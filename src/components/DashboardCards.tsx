import { SimStats } from '@/types/sim';
import { Smartphone, CheckCircle, XCircle, AlertTriangle, Clock } from 'lucide-react';

interface DashboardCardsProps {
  stats: SimStats;
}

const StatCard = ({
  title,
  value,
  icon: Icon,
  color,
  delay,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
  delay: string;
}) => (
  <div 
    className="glass-card rounded-xl p-6 animate-fade-in hover:scale-[1.02] transition-transform duration-300"
    style={{ animationDelay: delay }}
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-muted-foreground text-sm font-medium mb-1">{title}</p>
        <p className="text-4xl font-display font-bold tracking-tight">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  </div>
);

export const DashboardCards = ({ stats }: DashboardCardsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <StatCard
        title="Total SIMs"
        value={stats.total}
        icon={Smartphone}
        color="bg-primary/20 text-primary"
        delay="0ms"
      />
      <StatCard
        title="Active"
        value={stats.active}
        icon={CheckCircle}
        color="bg-status-active/20 text-status-active"
        delay="50ms"
      />
      <StatCard
        title="Deactivated"
        value={stats.deactivated}
        icon={XCircle}
        color="bg-status-deactivated/20 text-status-deactivated"
        delay="100ms"
      />
      <StatCard
        title="Expired"
        value={stats.expired}
        icon={AlertTriangle}
        color="bg-status-expired/20 text-status-expired"
        delay="150ms"
      />
      <StatCard
        title="Expiring Soon"
        value={stats.expiringSoon}
        icon={Clock}
        color="bg-status-warning/20 text-status-warning"
        delay="200ms"
      />
    </div>
  );
};
