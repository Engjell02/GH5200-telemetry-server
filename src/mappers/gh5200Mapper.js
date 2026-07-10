// Property ID -> { name, multiplier, unit }
// Source: official Teltonika GH5200 AVL ID List
const gh5200Mapper = {
  // --- Core status / permanent IO ---
  239: { name: "ignition", multiplier: 1, unit: "" }, // standard Teltonika ID, not in the excerpt you pasted but consistent across the FM family — worth confirming on first real packet
  240: { name: "movement", multiplier: 1, unit: "" },
  80:  { name: "dataMode", multiplier: 1, unit: "" },
  21:  { name: "gsmSignal", multiplier: 1, unit: "" },
  200: { name: "sleepMode", multiplier: 1, unit: "" },
  69:  { name: "gnssStatus", multiplier: 1, unit: "" },
  181: { name: "gnssPdop", multiplier: 0.1, unit: "" },
  182: { name: "gnssHdop", multiplier: 0.1, unit: "" },
  24:  { name: "speed", multiplier: 1, unit: "km/h" },
  205: { name: "gsmCellId", multiplier: 1, unit: "" },
  206: { name: "gsmAreaCode", multiplier: 1, unit: "" },
  241: { name: "activeGsmOperator", multiplier: 1, unit: "" },
  303: { name: "instantMovement", multiplier: 1, unit: "" },
  386: { name: "lastKnownPositionAge", multiplier: 1, unit: "s" },

  // --- Battery / power ---
  67:  { name: "batteryVoltage", multiplier: 0.001, unit: "V" },
  68:  { name: "batteryCurrent", multiplier: 0.001, unit: "A" },
  113: { name: "batteryLevel", multiplier: 1, unit: "%" },
  116: { name: "chargerConnected", multiplier: 1, unit: "" },
  390: { name: "powerEvent", multiplier: 1, unit: "" },

  // --- Motion / odometer ---
  199: { name: "tripOdometer", multiplier: 1, unit: "m" },
  16:  { name: "totalOdometer", multiplier: 1, unit: "m" },
  17:  { name: "axisX", multiplier: 0.001, unit: "G" },
  18:  { name: "axisY", multiplier: 0.001, unit: "G" },
  19:  { name: "axisZ", multiplier: 0.001, unit: "G" },
  250: { name: "trip", multiplier: 1, unit: "" },
  255: { name: "overSpeedingEvent", multiplier: 1, unit: "km/h" },

  // --- Safety / alerts (relevant for a wearable tracker) ---
  236: { name: "alarm", multiplier: 1, unit: "" },
  242: { name: "manDownFallDown", multiplier: 1, unit: "" },
  310: { name: "movementEvent", multiplier: 1, unit: "" },
  392: { name: "buttonClick", multiplier: 1, unit: "" },
  400: { name: "amberAlertState", multiplier: 1, unit: "" },
  401: { name: "amberAlertTimerValue", multiplier: 1, unit: "s" },
  403: { name: "heartRateAlert", multiplier: 1, unit: "BPM" },

  // --- SIM / identity ---
  11:  { name: "iccid1", multiplier: 1, unit: "" },
  14:  { name: "iccid2", multiplier: 1, unit: "" },
  854: { name: "userId", multiplier: 1, unit: "" },
  387: { name: "iso6709Coordinates", multiplier: 1, unit: "" },

  // --- Bluetooth / EYE wireless sensors ---
  263: { name: "btStatus", multiplier: 1, unit: "" },
  10800: { name: "eyeTemperature1", multiplier: 0.01, unit: "°C" },
  10801: { name: "eyeTemperature2", multiplier: 0.01, unit: "°C" },
  10802: { name: "eyeTemperature3", multiplier: 0.01, unit: "°C" },
  10803: { name: "eyeTemperature4", multiplier: 0.01, unit: "°C" },
  10804: { name: "eyeHumidity1", multiplier: 1, unit: "%" },
  10805: { name: "eyeHumidity2", multiplier: 1, unit: "%" },
  10806: { name: "eyeHumidity3", multiplier: 1, unit: "%" },
  10807: { name: "eyeHumidity4", multiplier: 1, unit: "%" },
  10820: { name: "eyeLowBattery1", multiplier: 1, unit: "" },
  10821: { name: "eyeLowBattery2", multiplier: 1, unit: "" },
  10822: { name: "eyeLowBattery3", multiplier: 1, unit: "" },
  10823: { name: "eyeLowBattery4", multiplier: 1, unit: "" },
};

module.exports = { gh5200Mapper };