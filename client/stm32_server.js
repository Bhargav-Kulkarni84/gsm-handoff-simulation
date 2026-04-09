import express from 'express';
import { SerialPort } from 'serialport';
import cors from 'cors';

const app = express();
const port = 3005;

app.use(cors());

let latestData = null; // store latest coordinates

const serial = new SerialPort({
  path: 'COM4',
  baudRate: 9600
});


let buffer = "";

serial.on('data', (data) => {

  // console.log("RAW:", data.toString());
  buffer += data.toString();

  let endIndex;

  while ((endIndex = buffer.indexOf('#')) !== -1) {

    const fullMessage = buffer.slice(0, endIndex + 1);
    buffer = buffer.slice(endIndex + 1);

    console.log("FULL MSG:", fullMessage);

   if (fullMessage.startsWith('$DATA') && fullMessage.includes(',')) {
    const cleaned = fullMessage
      .replace('$DATA,', '')
      .replace('#', '')
      .replace('\r', '')
      .replace('\n', '');

    const parts = cleaned.split(',');

    if (parts.length === 2) {
      const lat = parseFloat(parts[0]);
      const lng = parseFloat(parts[1]);

      if (!isNaN(lat) && !isNaN(lng)) {
        latestData = { lat, lng };
        console.log("Updated:", latestData);
      } else {
        console.log("Invalid numeric data:", fullMessage);
        }
      } 
    else {
      console.log("Invalid format:", fullMessage);
      }
    }

  }
});

// API endpoint
app.get('/coordinates', (req, res) => {
  res.json(latestData);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});