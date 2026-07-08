// Decoder for Teltonika Codec 8 Extended AVL packets

function decodeCodec8Extended(buffer) {
  let offset = 0;

  const preamble = buffer.readUInt32BE(offset); offset += 4;
  const dataFieldLength = buffer.readUInt32BE(offset); offset += 4;
  const codecId = buffer.readUInt8(offset); offset += 1;

  if (codecId !== 0x8e) {
    throw new Error(`Not a Codec 8 Extended packet (got 0x${codecId.toString(16)})`);
  }

  const numberOfData1 = buffer.readUInt8(offset); offset += 1;

  const records = [];

  for (let i = 0; i < numberOfData1; i++) {
    const record = {};

    // Timestamp (8 bytes, ms since epoch)
    const timestampMs = buffer.readBigUInt64BE(offset); offset += 8;
    record.timestamp = new Date(Number(timestampMs)).toISOString();

    // Priority (1 byte)
    record.priority = buffer.readUInt8(offset); offset += 1;

    // GPS Element (15 bytes)
    const lon = buffer.readInt32BE(offset); offset += 4;
    const lat = buffer.readInt32BE(offset); offset += 4;
    const altitude = buffer.readInt16BE(offset); offset += 2;
    const angle = buffer.readUInt16BE(offset); offset += 2;
    const satellites = buffer.readUInt8(offset); offset += 1;
    const speed = buffer.readUInt16BE(offset); offset += 2;

    record.gps = {
      lng: lon / 10000000,
      lat: lat / 10000000,
      altitude,
      angle,
      satellites,
      speed
    };

    // IO Element
    const eventIoId = buffer.readUInt16BE(offset); offset += 2;
    const totalIoCount = buffer.readUInt16BE(offset); offset += 2;

    record.eventIoId = eventIoId;
    record.io = {};

    // N1 - 1 byte values
    const n1 = buffer.readUInt16BE(offset); offset += 2;
    for (let j = 0; j < n1; j++) {
      const id = buffer.readUInt16BE(offset); offset += 2;
      const val = buffer.readUInt8(offset); offset += 1;
      record.io[id] = val;
    }

    // N2 - 2 byte values
    const n2 = buffer.readUInt16BE(offset); offset += 2;
    for (let j = 0; j < n2; j++) {
      const id = buffer.readUInt16BE(offset); offset += 2;
      const val = buffer.readUInt16BE(offset); offset += 2;
      record.io[id] = val;
    }

    // N4 - 4 byte values
    const n4 = buffer.readUInt16BE(offset); offset += 2;
    for (let j = 0; j < n4; j++) {
      const id = buffer.readUInt16BE(offset); offset += 2;
      const val = buffer.readUInt32BE(offset); offset += 4;
      record.io[id] = val;
    }

    // N8 - 8 byte values
    const n8 = buffer.readUInt16BE(offset); offset += 2;
    for (let j = 0; j < n8; j++) {
      const id = buffer.readUInt16BE(offset); offset += 2;
      const val = buffer.readBigUInt64BE(offset); offset += 8;
      record.io[id] = val.toString();
    }

    // NX - variable length values
    const nx = buffer.readUInt16BE(offset); offset += 2;
    for (let j = 0; j < nx; j++) {
      const id = buffer.readUInt16BE(offset); offset += 2;
      const len = buffer.readUInt16BE(offset); offset += 2;
      const val = buffer.slice(offset, offset + len); offset += len;
      record.io[id] = val.toString("hex");
    }

    records.push(record);
  }

  const numberOfData2 = buffer.readUInt8(offset); offset += 1;
  const crc = buffer.readUInt32BE(offset); offset += 4;

  return {
    codecId,
    numberOfData1,
    numberOfData2,
    records,
    crc
  };
}

module.exports = { decodeCodec8Extended };