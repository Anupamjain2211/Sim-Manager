import { useState, useEffect } from 'react';
import { Sim, SimStats } from '@/types/sim';
import { calculateDaysLeft } from '@/utils/dateUtils';

const STORAGE_KEY = 'sim-manager-data';

const initialSims: Sim[] = [
  {
    id: '1',
    simName: 'Personal',
    number: '9876543210',
    operator: 'Jio',
    simType: 'Prepaid',
    status: 'Active',
    lastRecharge: '2025-12-01',
    validityDays: 28,
    expiryDate: '2025-12-29',
    amount: 299,
    notes: 'Primary SIM'
  },
  {
    id: '2',
    simName: 'Office',
    number: '9876543211',
    operator: 'Airtel',
    simType: 'Postpaid',
    status: 'Active',
    lastRecharge: '2025-12-10',
    validityDays: 30,
    expiryDate: '2026-01-09',
    amount: 499,
  },
  {
    id: '3',
    simName: 'Family - Mom',
    number: '9876543212',
    operator: 'VI',
    simType: 'Prepaid',
    status: 'Active',
    lastRecharge: '2025-12-15',
    validityDays: 28,
    expiryDate: '2026-01-12',
    amount: 249,
  },
  {
    id: '4',
    simName: 'Data Only',
    number: '9876543213',
    operator: 'BSNL',
    simType: 'Prepaid',
    status: 'Deactivated',
    lastRecharge: '2025-10-01',
    validityDays: 28,
    expiryDate: '2025-10-29',
    amount: 199,
    notes: 'Old backup SIM'
  },
  {
    id: '5',
    simName: 'Travel SIM',
    number: '9876543214',
    operator: 'Jio',
    simType: 'Prepaid',
    status: 'Active',
    lastRecharge: '2025-12-17',
    validityDays: 3,
    expiryDate: '2025-12-20',
    amount: 99,
    notes: 'Expiring soon!'
  },
];

export const useSimStorage = () => {
  const [sims, setSims] = useState<Sim[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setSims(JSON.parse(stored));
    } else {
      setSims(initialSims);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSims));
    }
    setIsLoading(false);
  }, []);

  const saveSims = (newSims: Sim[]) => {
    setSims(newSims);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSims));
  };

  const addSim = (sim: Omit<Sim, 'id'>) => {
    const newSim: Sim = {
      ...sim,
      id: Date.now().toString(),
    };
    saveSims([...sims, newSim]);
  };

  const updateSim = (id: string, updates: Partial<Sim>) => {
    saveSims(sims.map(sim => sim.id === id ? { ...sim, ...updates } : sim));
  };

  const deleteSim = (id: string) => {
    saveSims(sims.filter(sim => sim.id !== id));
  };

  const getStats = (): SimStats => {
    const active = sims.filter(s => s.status === 'Active').length;
    const deactivated = sims.filter(s => s.status === 'Deactivated').length;
    const expired = sims.filter(s => {
      if (s.status === 'Deactivated') return false;
      return calculateDaysLeft(s.expiryDate) < 0;
    }).length;
    const expiringSoon = sims.filter(s => {
      if (s.status === 'Deactivated') return false;
      const days = calculateDaysLeft(s.expiryDate);
      return days >= 0 && days <= 3;
    }).length;

    return {
      total: sims.length,
      active,
      deactivated,
      expired,
      expiringSoon,
    };
  };

  const getAlerts = () => {
    return sims.filter(sim => {
      if (sim.status === 'Deactivated') return false;
      const days = calculateDaysLeft(sim.expiryDate);
      return days <= 3;
    });
  };

  return {
    sims,
    isLoading,
    addSim,
    updateSim,
    deleteSim,
    getStats,
    getAlerts,
  };
};
