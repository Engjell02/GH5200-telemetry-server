# GH5200 Telemetry Server

A Node.js TCP server that receives, decodes, and stores telemetry data from Teltonika GH5200 GPS trackers (and is designed to be extended to other Teltonika devices).

Built for development without wasting SIM card data: the entire pipeline is testable end-to-end using a built-in device simulator, before a real GH5200 ever connects.

## Features

- Raw TCP server implementing the Teltonika IMEI handshake
- Codec 8 Extended packet decoder (GPS + IO elements, CRC-16 validated)
- SQLite storage of every decoded record
- Device model identification via IMEI TAC lookup
- Per-model IO element mapping (raw property IDs → human-readable names)
- Built-in device simulator for testing without hardware or SIM data
- Designed to tunnel through [pinggy.io](https://pinggy.io) for local development against a public TCP endpoint

## Architecture

```
Development:
  Simulator → TCP Server → Decoder → Device Registry / Mapper → SQLite

Production (real device):
  GH5200 (SIM) → Mobile network → Pinggy tunnel → same TCP Server → ... → SQLite
```

Only the data source changes between development and production — the server, decoder, and storage logic stay identical.

## Project structure

```
gh5200-telemetry-server/
├── src/
│   ├── server/
│   │   └── tcpServer.js       # TCP server + IMEI handshake
│   ├── decoder/
│   │   └── codec8e.js         # Codec 8 Extended decoder
│   ├── simulator/
│   │   ├── encoder.js         # Builds valid Codec 8 Extended packets
│   │   └── gh5200Simulator.js # Simulated device (connect, send, reconnect)
│   ├── db/
│   │   └── database.js        # SQLite storage (node:sqlite)
│   ├── config/
│   │   └── deviceRegistry.js  # IMEI TAC → device model lookup
│   └── mappers/
│       ├── gh5200Mapper.js    # GH5200 AVL ID → property name + scaling
│       └── index.js           # Picks the right mapper for a given model
├── package.json
└── gh5200.db                  # created automatically on first run (gitignored)
```

## Requirements

- Node.js v22.5+ (uses the built-in `node:sqlite` module)
- A [pinggy.io](https://pinggy.io) account or the free anonymous tunnel, for exposing your local TCP server publicly during development
- A Teltonika GH5200 with an active SIM card (only needed for the final, real-device phase)

## Setup

```bash
git clone https://github.com/YOUR_USERNAME/gh5200-telemetry-server.git
cd gh5200-telemetry-server
npm install
```

## Running it

**1. Start the TCP server**

```bash
npm start
```

This runs on port 5000 by default and creates `gh5200.db` on first launch.

**2. Expose it publicly with Pinggy (for development, or to reach a real remote device)**

```bash
ssh -p 443 -R0:localhost:5000 tcp@a.pinggy.io
```

Pinggy will output a public `tcp://` address and port. Copy these.

**3a. Test with the simulator (no hardware needed)**

Update `HOST` and `PORT` in `src/simulator/gh5200Simulator.js` to match your current Pinggy tunnel, then:

```bash
node src/simulator/gh5200Simulator.js
```

The simulator connects, performs the IMEI handshake, and sends realistic GPS/IO data on an interval — automatically reconnecting if the connection drops.

**3b. Or connect a real GH5200**

Configure the device (via Teltonika Configurator or SMS) to send data to your Pinggy tunnel's host and port, using Codec 8 Extended.

## Device identification

Devices are identified by the TAC (Type Allocation Code) — the first 8 digits of their IMEI — rather than the full IMEI. This means one registry entry covers every physical unit of that model. See `src/config/deviceRegistry.js`.

If an incoming device's TAC isn't recognized, its IO data is still stored — the server keeps the raw property IDs instead of translating them to names, so no data is ever silently dropped for unmapped devices.

## Data storage

All decoded records are saved to a local SQLite database (`gh5200.db`), in a `telemetry` table containing IMEI, timestamp, GPS coordinates, and IO elements (as JSON). You can browse this directly using a SQLite viewer extension in VS Code.

## Roadmap / Status

- [x] TCP server + IMEI handshake
- [x] Codec 8 Extended decoder
- [x] SQLite storage
- [x] Device simulator
- [x] Device model identification + IO mapping
- [ ] Real GH5200 hardware integration
- [ ] Optional: forward decoded data to ThingsBoard or another platform

## License

MIT (or your choice)