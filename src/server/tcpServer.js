const net = require("net");
const { decodeCodec8Extended } = require("../decoder/codec8e");
const { insertRecord } = require("../db/database");
const { getModelByImei } = require("../config/deviceRegistry");
const { mapIoElements } = require("../mappers");
const { sendTelemetry } = require("../thingsboard/sender");

const PORT = 5000;

const server = net.createServer((socket) => {
  console.log("Client connected");

  let imeiReceived = false;
  let imei = null;

  socket.on("data", async (data) => {
    console.log("Received data (hex):", data.toString("hex"));

    if (!imeiReceived) {
      const imeiLength = data.readUInt16BE(0);
      imei = data.slice(2, 2 + imeiLength).toString("ascii");

      console.log("IMEI received:", imei);
      imeiReceived = true;

      socket.write(Buffer.from([0x01]));
      console.log("Sent: 01 (accepted)");
    } else {
      try {
        const decoded = decodeCodec8Extended(data);
        decoded.records = decoded.records.filter(record => {
          const isValidTime = new Date(record.timestamp).getFullYear() > 2020;
          if (!isValidTime) {
            console.log(`Skipping record with invalid pre-fix timestamp: ${record.timestamp}`);
          }
          return isValidTime;
        });
        const model = getModelByImei(imei);
        decoded.records.forEach(record => {
            record.mappedIo = mapIoElements(model, record.io);
        });
        console.log(`Device model: ${model}`);
        console.log("Decoded AVL data:");
        console.log(JSON.stringify(decoded, null, 2));

        decoded.records.forEach(record => insertRecord(imei, record));
        console.log(`Saved ${decoded.records.length} record(s) to database`);
        for (const record of decoded.records) {
          await sendTelemetry(model, record.mappedIo, record.gps);
        }

        const ack = Buffer.alloc(4);
        ack.writeUInt32BE(decoded.numberOfData1, 0);
        socket.write(ack);
        console.log(`Sent ACK: ${decoded.numberOfData1} record(s) accepted`);
      } catch (err) {
        console.log("Failed to decode AVL packet:", err.message);
      }
    }
  });

  socket.on("close", () => {
    console.log("Client disconnected");
  });

  socket.on("error", (err) => {
    console.log("Socket error:", err.message);
  });
});

server.listen(PORT, () => {
  console.log(`TCP Server running on port ${PORT}`);
});