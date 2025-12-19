import { Operator } from '@/types/sim';

export const operators: { value: Operator; label: string; color: string }[] = [
  { value: 'Jio', label: 'Jio', color: 'hsl(340, 82%, 52%)' },
  { value: 'Airtel', label: 'Airtel', color: 'hsl(0, 72%, 51%)' },
  { value: 'VI', label: 'Vi', color: 'hsl(280, 70%, 50%)' },
  { value: 'BSNL', label: 'BSNL', color: 'hsl(45, 93%, 47%)' },
  { value: 'Other', label: 'Other', color: 'hsl(215, 20%, 55%)' },
];

export const simTypes = [
  { value: 'Prepaid', label: 'Prepaid' },
  { value: 'Postpaid', label: 'Postpaid' },
];

export const validityOptions = [
  { value: 28, label: '28 Days' },
  { value: 56, label: '56 Days' },
  { value: 84, label: '84 Days' },
  { value: 365, label: '365 Days' },
];
