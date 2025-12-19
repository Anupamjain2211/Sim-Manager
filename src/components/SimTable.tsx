import { useState } from 'react';
import { Sim, Operator, SimStatus } from '@/types/sim';
import { calculateDaysLeft, formatDate, getStatusColor, getStatusLabel } from '@/utils/dateUtils';
import { operators } from '@/data/operators';
import { Edit2, Trash2, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

interface SimTableProps {
  sims: Sim[];
  onEdit: (sim: Sim) => void;
  onDelete: (id: string) => void;
}

const statusColorClasses = {
  active: 'bg-status-active/20 text-status-active border-status-active/30',
  warning: 'bg-status-warning/20 text-status-warning border-status-warning/30',
  expired: 'bg-status-expired/20 text-status-expired border-status-expired/30',
  deactivated: 'bg-status-deactivated/20 text-status-deactivated border-status-deactivated/30',
};

const rowColorClasses = {
  active: 'hover:bg-status-active/5',
  warning: 'bg-status-warning/5 hover:bg-status-warning/10',
  expired: 'bg-status-expired/5 hover:bg-status-expired/10',
  deactivated: 'opacity-60 hover:bg-muted/50',
};

export const SimTable = ({ sims, onEdit, onDelete }: SimTableProps) => {
  const [search, setSearch] = useState('');
  const [operatorFilter, setOperatorFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredSims = sims.filter(sim => {
    const matchesSearch = 
      sim.simName.toLowerCase().includes(search.toLowerCase()) ||
      sim.number.includes(search);
    const matchesOperator = operatorFilter === 'all' || sim.operator === operatorFilter;
    const matchesStatus = statusFilter === 'all' || sim.status === statusFilter;
    return matchesSearch && matchesOperator && matchesStatus;
  });

  const getOperatorBadge = (operator: Operator) => {
    const op = operators.find(o => o.value === operator);
    return (
      <Badge 
        variant="outline" 
        className="font-medium"
        style={{ 
          borderColor: op?.color,
          color: op?.color,
          backgroundColor: `${op?.color}15`
        }}
      >
        {operator}
      </Badge>
    );
  };

  return (
    <div className="glass-card rounded-xl p-6 animate-fade-in" style={{ animationDelay: '250ms' }}>
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-secondary/50 border-border/50"
          />
        </div>
        <div className="flex gap-2">
          <Select value={operatorFilter} onValueChange={setOperatorFilter}>
            <SelectTrigger className="w-[140px] bg-secondary/50 border-border/50">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Operator" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Operators</SelectItem>
              {operators.map(op => (
                <SelectItem key={op.value} value={op.value}>{op.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px] bg-secondary/50 border-border/50">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Deactivated">Deactivated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-lg border border-border/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/30 hover:bg-secondary/30">
              <TableHead className="font-semibold">SIM Name</TableHead>
              <TableHead className="font-semibold">Number</TableHead>
              <TableHead className="font-semibold">Operator</TableHead>
              <TableHead className="font-semibold">Type</TableHead>
              <TableHead className="font-semibold">Expiry Date</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSims.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                  No SIMs found. Add your first SIM to get started.
                </TableCell>
              </TableRow>
            ) : (
              filteredSims.map((sim) => {
                const daysLeft = calculateDaysLeft(sim.expiryDate);
                const statusType = getStatusColor(daysLeft, sim.status);
                return (
                  <TableRow 
                    key={sim.id} 
                    className={`transition-colors ${rowColorClasses[statusType]}`}
                  >
                    <TableCell className="font-medium">{sim.simName}</TableCell>
                    <TableCell className="font-mono text-muted-foreground">{sim.number}</TableCell>
                    <TableCell>{getOperatorBadge(sim.operator)}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-normal">
                        {sim.simType}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(sim.expiryDate)}
                    </TableCell>
                    <TableCell>
                      <Badge className={`${statusColorClasses[statusType]} border`}>
                        {getStatusLabel(daysLeft, sim.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit(sim)}
                          className="h-8 w-8"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDelete(sim.id)}
                          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
