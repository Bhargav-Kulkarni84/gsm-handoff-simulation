import { getDeviceHistory } from "./historyService.js";

function getDeviceAnalytics(deviceId) {

    const history = getDeviceHistory(deviceId);

    if (!history || history.length === 0) {
        return {
            message: "No data available"
        };
    }

    let totalHandoffs = 0;
    let totalTimeMs = 0;

    let rssiSums = {};
    let rssiCounts = {};

    let connectionTime = {};

    let previous = history[0];

    // Initialize first BS time bucket
    connectionTime[previous.connectedTo] = 0;

    for (let i = 1; i < history.length; i++) {

        const current = history[i];

        const timeDiff = current.time - previous.time;
        totalTimeMs += timeDiff;

        // --- Count Handoffs ---
        if (current.connectedTo !== previous.connectedTo) {
            totalHandoffs++;
        }

        // --- Track Connection Time ---
        if (!connectionTime[previous.connectedTo]) {
            connectionTime[previous.connectedTo] = 0;
        }

        connectionTime[previous.connectedTo] += timeDiff;

        // --- Track RSSI Averages ---
        Object.keys(current).forEach((key) => {

            if (key.startsWith("BS-")) {

                if (!rssiSums[key]) {
                    rssiSums[key] = 0;
                    rssiCounts[key] = 0;
                }

                if (current[key] !== undefined) {
                    rssiSums[key] += current[key];
                    rssiCounts[key]++;
                }
            }
        });

        previous = current;
    }

    // --- Calculate Average RSSI ---
    let averageRSSI = {};

    Object.keys(rssiSums).forEach((bs) => {
        averageRSSI[bs] = (rssiSums[bs] / rssiCounts[bs]).toFixed(2);
    });

    // --- Convert Connection Time to Seconds ---
    let connectionTimeSeconds = {};

    Object.keys(connectionTime).forEach((bs) => {
        connectionTimeSeconds[bs] = (connectionTime[bs] / 1000).toFixed(2);
    });

    // --- Handoff Frequency per Minute ---
    const totalMinutes = totalTimeMs / (1000 * 60);
    const handoffFrequency = totalMinutes > 0 
        ? (totalHandoffs / totalMinutes).toFixed(2)
        : 0;

    return {
        device: deviceId,
        totalSamples: history.length,
        totalHandoffs,
        averageRSSI,
        averageConnectionTime_seconds: connectionTimeSeconds,
        handoffFrequency_per_minute: handoffFrequency
    };
}

export { getDeviceAnalytics };