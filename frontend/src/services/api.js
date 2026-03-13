import axios from "axios";

const BASE_URL = "http://localhost:4000";

export const fetchHistory = async (deviceId) => {
  const res = await axios.get(`${BASE_URL}/history/${deviceId}`);
  return res.data;
};

export const fetchAnalytics = async (deviceId) => {
  const res = await axios.get(`${BASE_URL}/analytics/${deviceId}`);
  return res.data;
};