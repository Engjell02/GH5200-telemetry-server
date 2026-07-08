// Property ID -> { name, multiplier, unit }
// Source: official Teltonika GH5200 AVL ID List
// Only the most commonly used IDs are included here — add more from the
// wiki table any time you enable a new feature on the device.
const gh5200Mapper = {
  239: { name: "ignition", multiplier: 1, unit: "" },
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
  67:  { name: "batteryVoltage", multiplier: 0.001, unit: "V" },
  68:  { name: "batteryCurrent", multiplier: 0.001, unit: "A" },
  113: { name: "batteryLevel", multiplier: 1, unit: "%" },
  66:  { name: "externalVoltage", multiplier: 0.001, unit: "V" },
  800: { name: "extendedExternalVoltage", multiplier: 1, unit: "V" },
  241: { name: "activeGsmOperator", multiplier: 1, unit: "" },
  199: { name: "tripOdometer", multiplier: 1, unit: "m" },
  16:  { name: "totalOdometer", multiplier: 1, unit: "m" },
  1:   { name: "digitalInput1", multiplier: 1, unit: "" },
  2:   { name: "digitalInput2", multiplier: 1, unit: "" },
  3:   { name: "digitalInput3", multiplier: 1, unit: "" },
  262: { name: "digitalInput4", multiplier: 1, unit: "" },
  179: { name: "digitalOutput1", multiplier: 1, unit: "" },
  180: { name: "digitalOutput2", multiplier: 1, unit: "" },
  9:   { name: "analogInput1", multiplier: 0.001, unit: "V" },
  6:   { name: "analogInput2", multiplier: 0.001, unit: "V" },
  17:  { name: "axisX", multiplier: 0.001, unit: "G" },
  18:  { name: "axisY", multiplier: 0.001, unit: "G" },
  19:  { name: "axisZ", multiplier: 0.001, unit: "G" },
  72:  { name: "dallasTemperature1", multiplier: 0.1, unit: "°C" },
  116: { name: "chargerConnected", multiplier: 1, unit: "" },
  242: { name: "manDownFallDown", multiplier: 1, unit: "" },
  236: { name: "alarm", multiplier: 1, unit: "" },
  248: { name: "immobilizer", multiplier: 1, unit: "" },
  390: { name: "powerEvent", multiplier: 1, unit: "" },
};

module.exports = { gh5200Mapper };