// Document data extracted from the provided BC
const documentData = {
  date: "December 14th, 2021",
  seller: "Open Mineral",
  originalBuyer: "Company A, John Materials",
  correctedBuyer: "Company D Development Co",
  material: "Lead concentrate of Akzhal mine, Kazakhstan",
  quantity: "1500 dmt +/- 10%",
  delivery: "DAP ALASHANKOU",
  shipmentPeriod: "Dec 2023 to Mar 2024",
  tcRate: 320.00,
  rcRate: 5.00,
  assay: {
    zn: 9,
    pb: 65,
    cu: 0.2,
    au: 0.1,
    ag: 815,
    fe: "1.2% - 2%",
    sio2: "0.1%-0.15%",
    cao: "0.4% - 0.8%"
  },
  pricing: "LME Lead Cash Seller Settlement Price / LBMA Silver spot price",
  quotationalPeriod: "M+3, basis RWB shipped date",
  paymentTerms: {
    prepayment: "30% within 3 days after invoice",
    provisional: "95% against shipping documents within 3 days",
    final: "100% minus payments already made"
  }
};

export default documentData;