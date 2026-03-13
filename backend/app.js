import { getDeviceHistory } from "./services/historyService.js";
import { getDeviceAnalytics } from "./services/analyticsService.js";

import cors from "cors";
import express from 'express';

const app = express();
app.use(cors());

app.get("/history/:deviceId", (req, res) => {
    const history = getDeviceHistory(req.params.deviceId);
    res.json(history);
});

app.get("/analytics/:deviceId", (req, res) => {
    const analytics = getDeviceAnalytics(req.params.deviceId);
    res.json(analytics);
});

app.listen(4000,()=>{
    console.log("Listening on PORT 4000 : Ready To Process The STM Data");
})