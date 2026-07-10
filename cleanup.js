const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("./gh5200.db");

const result = db.prepare("DELETE FROM telemetry WHERE timestamp < ?").run("2020-01-01");
console.log("Deleted", result.changes, "invalid pre-fix records");

const remaining = db.prepare("SELECT COUNT(*) as count FROM telemetry").get();
console.log("Remaining rows:", remaining.count);