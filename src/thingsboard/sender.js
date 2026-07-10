const { THINGSBOARD_URL, deviceTokens, DEFAULT_TOKEN } = require("../config/thingsboardConfig");

async function sendTelemetry(model, mappedIo, gps) {
  const token = deviceTokens[model] || DEFAULT_TOKEN;

  if (!token) {
    console.log(`[ThingsBoard] No access token configured for model ${model}, skipping send.`);
    return;
  }

  if (!deviceTokens[model]) {
    console.log(`[ThingsBoard] Model ${model} not registered — sending to Unclassified-Device with raw IDs.`);
  }

  const payload = {
    ...mappedIo,
    lat: gps.lat,
    lng: gps.lng,
    speed: gps.speed,
    altitude: gps.altitude,
  };

  try {
    const response = await fetch(`${THINGSBOARD_URL}/api/v1/${token}/telemetry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.log(`[ThingsBoard] Send failed: HTTP ${response.status}`);
    } else {
      console.log("[ThingsBoard] Telemetry sent successfully");
    }
  } catch (err) {
    console.log("[ThingsBoard] Send error:", err.message);
  }
}

module.exports = { sendTelemetry };