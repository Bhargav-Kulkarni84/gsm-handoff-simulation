// import express from 'express';
// const app = express();

// app.use(express.json());

// // Receive GPS from phone
// app.post('/gps', (req, res) => {

//   const { latitude, longitude } = req.body;

//   console.log("Received from Mobile:");
//   console.log("Lat:", latitude);
//   console.log("Lon:", longitude);

//   res.send("GPS received successfully");
// });

// // Serve webpage
// app.get('/', (req, res) => {
 
//   res.send(`
//     <h2>Send GPS to Node Server</h2>
//     <button onclick="sendGPS()">Send GPS</button>

//     <script>
//       function sendGPS() {
//         navigator.geolocation.getCurrentPosition(function(position) {

//           fetch('/gps', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({
//               latitude: position.coords.latitude,
//               longitude: position.coords.longitude
//             })
//           })
//           .then(res => res.text())
//           .then(data => alert(data));

//         });
//       }
//     </script>
//   `);


// });

// // Listen properly
// app.listen(8000, "0.0.0.0", () => {
//   console.log("Server running on port 8000");
// });
