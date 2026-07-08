function crc16(buffer) {
  let crc = 0x0000;
  for (const byte of buffer) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) {
      if (crc & 1) crc = (crc >>> 1) ^ 0xA001;
      else crc = crc >>> 1;
    }
  }
  return crc & 0xffff;
}

// data = { lat, lng, altitude, angle, satellites, speed, io: { id: value, ... } }
function encodeCodec8Extended(data) {
  const parts = [];

  // Timestamp - 8 bytes
  const ts = Buffer.alloc(8);
  ts.writeBigUInt64BE(BigInt(Date.now()));
  parts.push(ts);

  // Priority - 1 byte
  parts.push(Buffer.from([data.priority ?? 1]));

  // GPS - 15 bytes
  const gps = Buffer.alloc(15);
  gps.writeInt32BE(Math.round(data.lng * 10000000), 0);
  gps.writeInt32BE(Math.round(data.lat * 10000000), 4);
  gps.writeInt16BE(data.altitude ?? 0, 8);
  gps.writeUInt16BE(data.angle ?? 0, 10);
  gps.writeUInt8(data.satellites ?? 0, 12);
  gps.writeUInt16BE(data.speed ?? 0, 13);
  parts.push(gps);

  // IO Element
  const ioEntries = Object.entries(data.io || {});
  const n1 = [], n2 = [], n4 = [];
  for (const [id, val] of ioEntries) {
    if (val <= 0xff) n1.push([Number(id), val]);
    else if (val <= 0xffff) n2.push([Number(id), val]);
    else n4.push([Number(id), val]);
  }

  const eventIoId = Buffer.alloc(2);
  eventIoId.writeUInt16BE(data.eventIoId ?? (n1[0]?.[0] || 0));
  parts.push(eventIoId);

  const totalIoCount = Buffer.alloc(2);
  totalIoCount.writeUInt16BE(n1.length + n2.length + n4.length);
  parts.push(totalIoCount);

  function buildGroup(entries, valueSize, writeFn) {
    const countBuf = Buffer.alloc(2);
    countBuf.writeUInt16BE(entries.length);
    parts.push(countBuf);
    for (const [id, val] of entries) {
      const idBuf = Buffer.alloc(2);
      idBuf.writeUInt16BE(id);
      const valBuf = Buffer.alloc(valueSize);
      writeFn(valBuf, val);
      parts.push(idBuf, valBuf);
    }
  }

  buildGroup(n1, 1, (buf, val) => buf.writeUInt8(val, 0));
  buildGroup(n2, 2, (buf, val) => buf.writeUInt16BE(val, 0));
  buildGroup(n4, 4, (buf, val) => buf.writeUInt32BE(val, 0));
  buildGroup([], 8, () => {}); // N8 - none for now
  buildGroup([], 0, () => {}); // NX - none for now

  const recordBuffer = Buffer.concat(parts);

  const codecId = Buffer.from([0x8e]);
  const numberOfData = Buffer.from([0x01]);

  const middle = Buffer.concat([codecId, numberOfData, recordBuffer, numberOfData]);

  const dataFieldLength = Buffer.alloc(4);
  dataFieldLength.writeUInt32BE(middle.length);

  const preamble = Buffer.alloc(4); // stays 0x00000000

  const crc = crc16(middle);
  const crcBuffer = Buffer.alloc(4);
  crcBuffer.writeUInt32BE(crc);

  return Buffer.concat([preamble, dataFieldLength, middle, crcBuffer]);
}

module.exports = { encodeCodec8Extended, crc16 };