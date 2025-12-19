export type Operator = 'Jio' | 'Airtel' | 'VI' | 'BSNL' | 'Other';
export type SimType = 'Prepaid' | 'Postpaid';
export type SimStatus = 'Active' | 'Deactivated';

export interface Sim {
  id: string;
  simName: string;
  number: string;
  operator: Operator;
  simType: SimType;
  status: SimStatus;
  lastRecharge: string;
  validityDays: number;
  expiryDate: string;
  amount: number;
  notes?: string;
}

export interface SimStats {
  total: number;
  active: number;
  deactivated: number;
  expired: number;
  expiringSoon: number;
}
