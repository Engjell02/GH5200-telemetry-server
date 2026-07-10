const { gh5200Mapper } = require("./gh5200Mapper");
// const { fmc003Mapper } = require("./fmc003Mapper"); // add this later

const mappersByModel = {
  GH5200: gh5200Mapper,
  // FMC003: fmc003Mapper,
};

function mapIoElements(model, rawIo) {
  const mapper = mappersByModel[model];
  const mapped = {};

  for (const [id, rawValue] of Object.entries(rawIo)) {
    const entry = mapper ? mapper[id] : null;

    if (entry) {
      mapped[entry.name] = typeof rawValue === "number"
        ? Math.round(rawValue * entry.multiplier * 1000) / 1000
        : rawValue;    } else {
      mapped[id] = rawValue;
    }
  }

  return mapped;
}

module.exports = { mapIoElements };