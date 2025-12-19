import { Sim, SimStats } from '@/types/sim';
import { operators } from '@/data/operators';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { TrendingUp, Users, Signal } from 'lucide-react';

interface DashboardChartsProps {
  sims: Sim[];
  stats: SimStats;
}

export const DashboardCharts = ({ sims, stats }: DashboardChartsProps) => {
  // Status distribution data
  const statusData = [
    { name: 'Active', value: stats.active, color: 'hsl(160, 84%, 39%)' },
    { name: 'Deactivated', value: stats.deactivated, color: 'hsl(0, 0%, 45%)' },
  ].filter(item => item.value > 0);

  // Operator distribution data
  const operatorData = operators.map(op => ({
    name: op.label,
    count: sims.filter(sim => sim.operator === op.value).length,
    color: op.color,
  })).filter(item => item.count > 0);

  // SIM Type distribution
  const typeData = [
    { name: 'Prepaid', value: sims.filter(s => s.simType === 'Prepaid').length, color: 'hsl(260, 100%, 67%)' },
    { name: 'Postpaid', value: sims.filter(s => s.simType === 'Postpaid').length, color: 'hsl(190, 95%, 45%)' },
  ].filter(item => item.value > 0);

  // Health score calculation
  const healthScore = stats.total > 0 
    ? Math.round(((stats.active - stats.expired - stats.expiringSoon) / stats.total) * 100)
    : 0;

  const getHealthColor = (score: number) => {
    if (score >= 70) return 'text-status-active';
    if (score >= 40) return 'text-status-warning';
    return 'text-status-expired';
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card px-3 py-2 rounded-lg border border-border/50">
          <p className="text-sm font-medium">{payload[0].name}</p>
          <p className="text-lg font-bold text-primary">{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  if (stats.total === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '250ms' }}>
      {/* Status Distribution */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-primary" />
          <h3 className="font-display font-semibold">Status Overview</h3>
        </div>
        <div className="h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                strokeWidth={0}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-3xl font-display font-bold">{stats.total}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-6 mt-4">
          {statusData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm text-muted-foreground">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Operator Distribution */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Signal className="w-5 h-5 text-primary" />
          <h3 className="font-display font-semibold">By Operator</h3>
        </div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={operatorData} layout="vertical" margin={{ left: 0, right: 20 }}>
              <XAxis type="number" hide />
              <YAxis 
                type="category" 
                dataKey="name" 
                width={60}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="count" 
                radius={[0, 6, 6, 0]}
                barSize={20}
              >
                {operatorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          {operatorData.map((item) => (
            <div key={item.name} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-muted-foreground">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Health Score & Type Distribution */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-display font-semibold">Health & Type</h3>
        </div>
        
        {/* Health Score */}
        <div className="relative mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Portfolio Health</span>
            <span className={`text-2xl font-display font-bold ${getHealthColor(healthScore)}`}>
              {Math.max(0, healthScore)}%
            </span>
          </div>
          <div className="h-3 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{ 
                width: `${Math.max(0, healthScore)}%`,
                background: healthScore >= 70 
                  ? 'linear-gradient(90deg, hsl(160, 84%, 39%), hsl(160, 84%, 50%))' 
                  : healthScore >= 40 
                    ? 'linear-gradient(90deg, hsl(38, 92%, 50%), hsl(45, 93%, 60%))' 
                    : 'linear-gradient(90deg, hsl(0, 72%, 51%), hsl(0, 72%, 60%))'
              }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {stats.expired > 0 && `${stats.expired} expired`}
            {stats.expired > 0 && stats.expiringSoon > 0 && ' • '}
            {stats.expiringSoon > 0 && `${stats.expiringSoon} expiring soon`}
          </p>
        </div>

        {/* Type Distribution */}
        <div className="h-24">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={typeData}
                cx="50%"
                cy="50%"
                innerRadius={25}
                outerRadius={40}
                paddingAngle={4}
                dataKey="value"
                strokeWidth={0}
              >
                {typeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-6 mt-2">
          {typeData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-muted-foreground">{item.name}: {item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
