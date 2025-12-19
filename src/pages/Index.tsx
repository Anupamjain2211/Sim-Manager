import { useState, useEffect } from 'react';
import { Sim } from '@/types/sim';
import { useSimStorage } from '@/hooks/useSimStorage';
import { calculateExpiryDate } from '@/utils/dateUtils';
import { Header } from '@/components/Header';
import { DashboardCards } from '@/components/DashboardCards';
import { DashboardCharts } from '@/components/DashboardCharts';
import { SimTable } from '@/components/SimTable';
import { SimForm } from '@/components/SimForm';
import { RechargeAlert } from '@/components/RechargeAlert';
import { DeleteConfirm } from '@/components/DeleteConfirm';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const { sims, isLoading, addSim, updateSim, deleteSim, getStats, getAlerts } = useSimStorage();
  const { toast } = useToast();
  
  const [formOpen, setFormOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editingSim, setEditingSim] = useState<Sim | null>(null);
  const [deletingSim, setDeletingSim] = useState<Sim | null>(null);

  const stats = getStats();
  const alerts = getAlerts();

  // Show alert popup on load if there are alerts
  useEffect(() => {
    if (!isLoading && alerts.length > 0) {
      const timer = setTimeout(() => setAlertOpen(true), 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, alerts.length]);

  const handleAddSim = (data: Omit<Sim, 'id'>) => {
    addSim(data);
    toast({
      title: 'SIM Added',
      description: `${data.simName} has been added successfully.`,
    });
  };

  const handleUpdateSim = (data: Partial<Sim>) => {
    if (editingSim) {
      updateSim(editingSim.id, data);
      toast({
        title: 'SIM Updated',
        description: `${data.simName || editingSim.simName} has been updated.`,
      });
      setEditingSim(null);
    }
  };

  const handleEdit = (sim: Sim) => {
    setEditingSim(sim);
    setFormOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    const sim = sims.find(s => s.id === id);
    if (sim) {
      setDeletingSim(sim);
      setDeleteOpen(true);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingSim) {
      deleteSim(deletingSim.id);
      toast({
        title: 'SIM Deleted',
        description: `${deletingSim.simName} has been removed.`,
        variant: 'destructive',
      });
      setDeletingSim(null);
      setDeleteOpen(false);
    }
  };

  const handleMarkRecharged = (sim: Sim) => {
    const today = new Date().toISOString().split('T')[0];
    const newExpiry = calculateExpiryDate(today, sim.validityDays);
    updateSim(sim.id, {
      lastRecharge: today,
      expiryDate: newExpiry,
    });
    toast({
      title: 'Marked as Recharged',
      description: `${sim.simName} validity extended to ${newExpiry}.`,
    });
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingSim(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Background glow effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative">
        <Header 
          alertCount={alerts.length}
          onAddClick={() => setFormOpen(true)}
          onAlertClick={() => setAlertOpen(true)}
        />

        <main className="container mx-auto px-4 py-8 space-y-8">
          <DashboardCards stats={stats} />
          <DashboardCharts sims={sims} stats={stats} />
          <SimTable 
            sims={sims} 
            onEdit={handleEdit} 
            onDelete={handleDeleteClick} 
          />
        </main>
      </div>

      <SimForm
        open={formOpen}
        onClose={handleFormClose}
        onSubmit={editingSim ? handleUpdateSim : handleAddSim}
        editingSim={editingSim}
      />

      <RechargeAlert
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        alerts={alerts}
        onMarkRecharged={handleMarkRecharged}
      />

      <DeleteConfirm
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        simName={deletingSim?.simName || ''}
      />
    </div>
  );
};

export default Index;
