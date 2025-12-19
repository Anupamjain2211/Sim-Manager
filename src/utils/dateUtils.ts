import { format, differenceInDays, addDays, parseISO, isValid } from 'date-fns';

export const calculateExpiryDate = (lastRecharge: string, validityDays: number): string => {
  const rechargeDate = parseISO(lastRecharge);
  if (!isValid(rechargeDate)) return '';
  const expiry = addDays(rechargeDate, validityDays);
  return format(expiry, 'yyyy-MM-dd');
};

export const calculateDaysLeft = (expiryDate: string): number => {
  const expiry = parseISO(expiryDate);
  if (!isValid(expiry)) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return differenceInDays(expiry, today);
};

export const formatDate = (date: string): string => {
  const parsed = parseISO(date);
  if (!isValid(parsed)) return 'Invalid Date';
  return format(parsed, 'dd MMM yyyy');
};

export const getStatusColor = (daysLeft: number, status: string): 'active' | 'warning' | 'expired' | 'deactivated' => {
  if (status === 'Deactivated') return 'deactivated';
  if (daysLeft < 0) return 'expired';
  if (daysLeft <= 3) return 'warning';
  return 'active';
};

export const getStatusLabel = (daysLeft: number, status: string): string => {
  if (status === 'Deactivated') return 'Deactivated';
  if (daysLeft < 0) return 'Expired';
  if (daysLeft === 0) return 'Expires Today';
  if (daysLeft <= 3) return `${daysLeft} days left`;
  return `${daysLeft} days left`;
};
