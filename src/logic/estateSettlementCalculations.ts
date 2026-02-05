export interface EstateSettlementInput {
  estateValueRange: string;
  probateRequired: string;
  stateOfResidence: string;
  attorneyInvolvement: string;
  executorCompensation: string;
}

export interface EstateSettlementResult {
  totalCostLow: number;
  totalCostHigh: number;
  legalCostLow: number;
  legalCostHigh: number;
  adminCostLow: number;
  adminCostHigh: number;
  timelineComplexity: string;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const ESTATE_VALUE: Record<string, number> = {
  'under-100k': 75000,
  '100k-500k': 300000,
  '500k-1m': 750000,
  '1m-3m': 2000000,
  '3m-plus': 5000000,
};

const PROBATE_COST_PCT: Record<string, [number, number]> = {
  'yes': [0.02, 0.05],
  'no': [0.005, 0.01],
};

const STATE_MULT: Record<string, [number, number]> = {
  'low-cost': [0.7, 0.85],
  'average': [0.9, 1.1],
  'high-cost': [1.1, 1.3],
  'very-high-cost': [1.3, 1.6],
};

const ATTORNEY_FEES: Record<string, [number, number]> = {
  'none': [0, 500],
  'limited': [1000, 3000],
  'standard': [3000, 8000],
  'full': [8000, 20000],
  'complex': [20000, 50000],
};

const EXECUTOR_COMP_PCT: Record<string, [number, number]> = {
  'waived': [0, 0],
  'minimal': [0.005, 0.01],
  'standard': [0.01, 0.03],
  'statutory-max': [0.03, 0.05],
};

const ADMIN_BASE: Record<string, [number, number]> = {
  'under-100k': [500, 1500],
  '100k-500k': [1000, 3000],
  '500k-1m': [2000, 5000],
  '1m-3m': [3000, 8000],
  '3m-plus': [5000, 15000],
};

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function calculateEstateSettlement(input: EstateSettlementInput): EstateSettlementResult {
  const estateValue = ESTATE_VALUE[input.estateValueRange] ?? 300000;
  const probate = PROBATE_COST_PCT[input.probateRequired] ?? PROBATE_COST_PCT['yes']!;
  const state = STATE_MULT[input.stateOfResidence] ?? STATE_MULT['average']!;
  const attorney = ATTORNEY_FEES[input.attorneyInvolvement] ?? ATTORNEY_FEES['standard']!;
  const executor = EXECUTOR_COMP_PCT[input.executorCompensation] ?? EXECUTOR_COMP_PCT['standard']!;
  const admin = ADMIN_BASE[input.estateValueRange] ?? ADMIN_BASE['100k-500k']!;

  const probateCostLow = Math.round(estateValue * probate[0] * state[0]);
  const probateCostHigh = Math.round(estateValue * probate[1] * state[1]);

  const executorCostLow = Math.round(estateValue * executor[0]);
  const executorCostHigh = Math.round(estateValue * executor[1]);

  const legalCostLow = Math.round(attorney[0] * state[0]);
  const legalCostHigh = Math.round(attorney[1] * state[1]);

  const adminCostLow = Math.round(admin[0] * state[0]);
  const adminCostHigh = Math.round(admin[1] * state[1]);

  const totalCostLow = probateCostLow + executorCostLow + legalCostLow + adminCostLow;
  const totalCostHigh = probateCostHigh + executorCostHigh + legalCostHigh + adminCostHigh;

  let timelineComplexity = 'Simple';
  if (input.probateRequired === 'yes' && (input.estateValueRange === '1m-3m' || input.estateValueRange === '3m-plus')) {
    timelineComplexity = 'Complex';
  } else if (input.probateRequired === 'yes' || input.attorneyInvolvement === 'complex') {
    timelineComplexity = 'Moderate';
  }

  const breakdown: EstateSettlementResult['breakdown'] = [
    { label: 'Probate / Court Costs', valueLow: fmt(probateCostLow), valueHigh: fmt(probateCostHigh) },
    { label: 'Attorney Fees', valueLow: fmt(legalCostLow), valueHigh: fmt(legalCostHigh) },
    { label: 'Executor Compensation', valueLow: fmt(executorCostLow), valueHigh: fmt(executorCostHigh) },
    { label: 'Administrative Costs', valueLow: fmt(adminCostLow), valueHigh: fmt(adminCostHigh) },
    { label: 'Total Settlement Cost', valueLow: fmt(totalCostLow), valueHigh: fmt(totalCostHigh) },
    { label: 'Timeline Complexity', valueLow: timelineComplexity, valueHigh: timelineComplexity },
  ];

  return { totalCostLow, totalCostHigh, legalCostLow, legalCostHigh, adminCostLow, adminCostHigh, timelineComplexity, breakdown };
}
