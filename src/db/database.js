const { DatabaseSync } = require("node:sqlite");
const path = require("path");

const dbPath = path.join(__dirname, "..", "..", "gh5200.db");
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS telemetry (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    imei TEXT,
    timestamp TEXT,
    priority INTEGER,
    lat REAL,
    lng REAL,
    altitude INTEGER,
    angle INTEGER,
    satellites INTEGER,
    speed INTEGER,
    event_io_id INTEGER,
    io_elements TEXT,
    received_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

const insertStmt = db.prepare(`
  INSERT INTO telemetry
    (imei, timestamp, priority, lat, lng, altitude, angle, satellites, speed, event_io_id, io_elements)
  VALUES
    (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

function insertRecord(imei, record) {
  insertStmt.run(
    imei,
    record.timestamp,
    record.priority,
    record.gps.lat,
    record.gps.lng,
    record.gps.altitude,
    record.gps.angle,
    record.gps.satellites,
    record.gps.speed,
    record.eventIoId,
    JSON.stringify(record.io)
  );
}

module.exports = { insertRecord, db };