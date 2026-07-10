const net = require("net");

const HOST = "wokfk-77-28-217-117.run.pinggy-free.link"; 
const PORT = 43115;

const imeiPacket = Buffer.from("000F333532303933303839393939393939", "hex");

// Real, verified Teltonika Codec 8 Extended sample packet (1 GPS record)
const avlPacket = Buffer.from(
  "000000000000004A8E010000016B412CEE0001000000000000000000000000000000000100050001000101000100110" +
  "01D00010010015E2C880002000B000000003544C87A000E000000001DD7E06A00000100002994",
  "hex"
);

const client = net.createConnection(PORT, HOST, () => {
  console.log("Connected — sending IMEI...");
  client.write(imeiPacket);
});

let stage = "imei";

client.on("data", (data) => {
  console.log("Reply from server:", data.toString("hex"));

  if (stage === "imei") {
    console.log("IMEI accepted, sending AVL data...");
    stage = "avl";
    client.write(avlPacket);
  } else {
    console.log("AVL data acknowledged. Closing.");
    client.end();
  }
});

client.on("close", () => console.log("Connection closed"));
client.on("error", (err) => console.log("Client error:", err.message));