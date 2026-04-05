import express from 'express';
import { SerialPort } from "serialport";
import { ReadlineParser } from '@serialport/parser-readline';
import { currentMobileCoordinates } from '../02.mobilestation/00.currentMobileCoordinates';

//Set the latest coordinates to the fixed start coordinates.
let latestCoordinates = currentMobileCoordinates;

//Serial connection for usb to ttl and stm32.
const port = new SerialPort({

    path : 'COM3',
    baudRate: 9600

})

const parser = port.pipe(new ReadlineParser({delimiter : '\n'}));

parser.on('data',(line)=>{
    console.log("Received:",line);
    const [lat, lng] = line.split(',').map(Number);
    latestCoordinates = {lat,lng};
})

const app = express();

app.get('/coords',(req,res)=>{
    res.json(latestCoordinates);
})

app.listen('3001',()=>{
    console.log("Listening on port 3001");
})