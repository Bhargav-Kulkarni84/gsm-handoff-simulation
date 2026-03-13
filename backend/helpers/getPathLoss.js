function getPathLoss(d,f,gt,gr){

    //Distance in Meters, f in HZ
    // const PL = 20*log10(d) + 20*log10(f) - 10*log10(gt*gr) - 147.55;

    //If distance become too small then RSSI could become unpractical 

    // 1 meter is the minimum allowed distance.
    if (d < 0.001) {
        d = 0.001;
    }

    //Distance in Km, f in Mhz
    const PL = 20*Math.log10(d) + 20*Math.log10(f) - 10*Math.log10(gt*gr) + 32.44;

    console.log("Distance:", d);
    console.log("Frequency:", f);
    console.log("PL:", PL);

    return PL;
}

export {getPathLoss}