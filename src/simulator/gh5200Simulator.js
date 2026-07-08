const net = require("net");
const { encodeCodec8Extended } = require("./encoder");

const HOST = "jwqpd-31-11-75-118.run.pinggy-free.link"; 
const PORT = 44209;
const IMEI = "352093089999999";
const SEND_INTERVAL_MS = 10000; // send new GPS data every 10 seconds

// Skopje area, roughly — feel free to change
let lat = 41.9981;
let lng = 21.4254;

function buildImeiPacket(imei) {
  const imeiBuffer = Buffer.from(imei, "ascii");
  const lengthBuffer = Buffer.alloc(2);
  lengthBuffer.writeUInt16BE(imeiBuffer.length);
  return Buffer.concat([lengthBuffer, imeiBuffer]);
}

function randomWalk(value, maxDelta) {
  return value + (Math.random() * 2 - 1) * maxDelta;
}

function buildFakeAvlPacket() {
  lat = randomWalk(lat, 0.0005);
  lng = randomWalk(lng, 0.0005);

  return encodeCodec8Extended({
    lat,
    lng,
    altitude: 100 + Math.floor(Math.random() * 20),
    angle: Math.floor(Math.random() * 360),
    satellites: 6 + Math.floor(Math.random() * 6),
    speed: Math.floor(Math.random() * 80),
    priority: 1,
    eventIoId: 1,
    io: {
      1: 1,   // ignition
      21: 4,  // gsm signal
      66: Math.floor(11000 + Math.random() * 2000), // battery voltage (mV)
      240: Math.random() > 0.5 ? 1 : 0 // movement
    }
  });
}

function connect() {
  const client = net.createConnection(PORT, HOST, () => {
    console.log("[SIM] Connected. Sending IMEI:", IMEI);
    client.write(buildImeiPacket(IMEI));
  });

  let handshakeDone = false;
  let intervalHandle = null;

  client.on("data", (data) => {
    if (!handshakeDone) {
      if (data.length === 1 && data[0] === 0x01) {
        console.log("[SIM] IMEI accepted. Starting to send AVL data every", SEND_INTERVAL_MS / 1000, "seconds.");
        handshakeDone = true;

        intervalHandle = setInterval(() => {
          const packet = buildFakeAvlPacket();
          console.log(`[SIM] Sending AVL data — lat: ${lat.toFixed(6)}, lng: ${lng.toFixed(6)}`);
          client.write(packet);
        }, SEND_INTERVAL_MS);
      } else {
        console.log("[SIM] IMEI rejected by server. Closing.");
        client.end();
      }
    } else {
      const acked = data.readUInt32BE(0);
      console.log("[SIM] Server acknowledged", acked, "record(s)");
    }
  });

  client.on("close", () => {
    console.log("[SIM] Connection closed. Reconnecting in 5 seconds...");
    if (intervalHandle) clearInterval(intervalHandle);
    setTimeout(connect, 5000);
  });

  client.on("error", (err) => {
    console.log("[SIM] Connection error:", err.message);
  });
}

connect();