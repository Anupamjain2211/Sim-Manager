import { Sim } from '@/types/sim';
import { calculateDaysLeft, formatDate } from '@/utils/dateUtils';
import { operators } from '@/data/operators';
import { AlertTriangle, X, Clock, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface RechargeAlertProps {
  open: boolean;
  onClose: () => void;
  alerts: Sim[];
  onMarkRecharged: (sim: Sim) => void;
}

export const RechargeAlert = ({ open, onClose, alerts, onMarkRecharged }: RechargeAlertProps) => {
  if (alerts.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] glass-card border-status-warning/30">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-status-warning">
            <AlertTriangle className="w-5 h-5" />
            Recharge Alerts
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
          {alerts.map((sim) => {
            const daysLeft = calculateDaysLeft(sim.expiryDate);
            const isExpired = daysLeft < 0;
            const operator = operators.find(o => o.value === sim.operator);
            
            return (
              <div 
                key={sim.id}
                className={`p-4 rounded-lg border ${
                  isExpired 
                    ? 'bg-status-expired/10 border-status-expired/30' 
                    : 'bg-status-warning/10 border-status-warning/30'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{sim.simName}</h4>
                    <p className="text-sm text-muted-foreground font-mono">{sim.number}</p>
                  </div>
                  <span 
                    className="text-xs px-2 py-1 rounded-full font-medium"
                    style={{ 
                      backgroundColor: `${operator?.color}20`,
                      color: operator?.color 
                    }}
                  >
                    {sim.operator}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 text-sm mb-3">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formatDate(sim.expiryDate)}</span>
                  </div>
                  <div className={`font-semibold ${isExpired ? 'text-status-expired' : 'text-status-warning'}`}>
                    {isExpired ? 'Expired' : daysLeft === 0 ? 'Expires Today!' : `${daysLeft} days left`}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 h-8"
                    onClick={() => onMarkRecharged(sim)}
                  >
                    <CreditCard className="w-3.5 h-3.5 mr-1.5" />
                    Mark Recharged
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end pt-2">
          <Button variant="ghost" onClick={onClose}>
            Dismiss All
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
