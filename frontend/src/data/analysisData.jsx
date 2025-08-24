// Analysis data
export const assayComposition = [
  { name: 'Pb (Lead)', value: 65, color: '#8884d8' },
  { name: 'Zn (Zinc)', value: 9, color: '#82ca9d' },
  { name: 'Fe (Iron)', value: 1.6, color: '#ffc658' },
  { name: 'Cu (Copper)', value: 0.2, color: '#ff7300' }
];

export const preciousMetals = [
  { name: 'Ag (Silver)', value: 815, unit: 'g/t', color: '#c0c0c0' },
  { name: 'Au (Gold)', value: 0.1, unit: 'g/t', color: '#ffd700' }
];

export const paymentStructure = [
  { name: 'Prepayment', value: 30, color: '#ff6b6b' },
  { name: 'Provisional Balance', value: 65, color: '#4ecdc4' },
  { name: 'Final Balance', value: 5, color: '#45b7d1' }
];

export const marketComparison = [
  { category: 'TC Rate', current: 320, market: 280, benchmark: 300 },
  { category: 'RC Rate', current: 5.0, market: 4.2, benchmark: 4.5 }
];

export const riskFactors = [
  {
    factor: "High Treatment Charge",
    impact: "High",
    description: "TC of $320/dmt is above market average of $280/dmt",
    recommendation: "Consider negotiating lower TC rate"
  },
  {
    factor: "Buyer Change",
    impact: "Medium", 
    description: "Buyer changed from 'Company A' to 'Company D Development Co'",
    recommendation: "Verify buyer credentials and payment history"
  },
  {
    factor: "Long Shipment Window",
    impact: "Low",
    description: "4-month shipment period (Dec 2023 - Mar 2024)",
    recommendation: "Monitor shipping schedules and logistics"
  },
  {
    factor: "High Silver Content",
    impact: "Positive",
    description: "Silver content of 815 g/t is excellent for lead concentrate",
    recommendation: "Ensure proper RC pricing for silver recovery"
  }
];

export const qualityAnalysis = {
  leadGrade: { value: 65, benchmark: 60, status: 'excellent' },
  silverContent: { value: 815, benchmark: 500, status: 'excellent' },
  zincContent: { value: 9, benchmark: 8, status: 'good' },
  impurities: { 
    fe: { max: 2, current: 1.6, status: 'acceptable' },
    sio2: { max: 0.15, current: 0.125, status: 'good' },
    cao: { max: 0.8, current: 0.6, status: 'good' }
  }
};

export const financialProjection = [
  { month: 'Dec 2023', volume: 375, revenue: 120000 },
  { month: 'Jan 2024', volume: 500, revenue: 160000 },
  { month: 'Feb 2024', volume: 500, revenue: 160000 },
  { month: 'Mar 2024', volume: 125, revenue: 40000 }
];