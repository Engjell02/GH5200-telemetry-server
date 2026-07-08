// TAC (Type Allocation Code) = first 8 digits of any IMEI.
// One TAC can apply to thousands of physical devices of the same model.
const tacRegistry = {
  /////////////////////   GH5200    //////////////////
  "35209308": "GH5200",
  "35209408": "GH5200",
  "35848008": "GH5200",
  "35963210": "GH5200",
  "35963310": "GH5200",
  "35401711": "GH5200",
  "35401811": "GH5200",
  "35401911": "GH5200",
  "35042406": "GH5200",
  "35054450": "GH5200",
  "35262569": "GH5200",
  "35707329": "GH5200",
  "35754437": "GH5200",
  "35031717": "GH5200",
  "35061207": "GH5200",
  "35201670": "GH5200",
  "35259257": "GH5200",
  "35320135": "GH5200",
  "35369184": "GH5200",
  "35374237": "GH5200",
  "35400239": "GH5200",
  "35470562": "GH5200",
  "35537174": "GH5200",
  "35622951": "GH5200",
  "35678630": "GH5200",
  "35681116": "GH5200",
  "35833470": "GH5200",
  "35849675": "GH5200"
};

function getModelByImei(imei) {
  const tac = imei.substring(0, 8);
  return tacRegistry[tac] || "UNKNOWN";
}

module.exports = { tacRegistry, getModelByImei };