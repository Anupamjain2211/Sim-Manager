import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Sim, Operator, SimType, SimStatus } from '@/types/sim';
import { calculateExpiryDate } from '@/utils/dateUtils';
import { operators, simTypes, validityOptions } from '@/data/operators';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

const formSchema = z.object({
  simName: z.string().min(1, 'SIM name is required').max(50),
  number: z.string().min(10, 'Enter valid 10-digit number').max(10, 'Enter valid 10-digit number').regex(/^\d+$/, 'Only digits allowed'),
  operator: z.enum(['Jio', 'Airtel', 'VI', 'BSNL', 'Other'] as const),
  simType: z.enum(['Prepaid', 'Postpaid'] as const),
  status: z.enum(['Active', 'Deactivated'] as const),
  lastRecharge: z.string().min(1, 'Recharge date is required'),
  validityDays: z.number().min(1, 'Validity is required'),
  amount: z.number().min(0, 'Amount must be positive'),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface SimFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Sim, 'id'> | Partial<Sim>) => void;
  editingSim?: Sim | null;
}

export const SimForm = ({ open, onClose, onSubmit, editingSim }: SimFormProps) => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      simName: '',
      number: '',
      operator: 'Jio',
      simType: 'Prepaid',
      status: 'Active',
      lastRecharge: new Date().toISOString().split('T')[0],
      validityDays: 28,
      amount: 299,
      notes: '',
    },
  });

  useEffect(() => {
    if (editingSim) {
      form.reset({
        simName: editingSim.simName,
        number: editingSim.number,
        operator: editingSim.operator,
        simType: editingSim.simType,
        status: editingSim.status,
        lastRecharge: editingSim.lastRecharge,
        validityDays: editingSim.validityDays,
        amount: editingSim.amount,
        notes: editingSim.notes || '',
      });
    } else {
      form.reset({
        simName: '',
        number: '',
        operator: 'Jio',
        simType: 'Prepaid',
        status: 'Active',
        lastRecharge: new Date().toISOString().split('T')[0],
        validityDays: 28,
        amount: 299,
        notes: '',
      });
    }
  }, [editingSim, form, open]);

  const handleSubmit = (data: FormData) => {
    const expiryDate = calculateExpiryDate(data.lastRecharge, data.validityDays);
    onSubmit({
      ...data,
      expiryDate,
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] glass-card border-border/50">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">
            {editingSim ? 'Edit SIM' : 'Add New SIM'}
          </DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="simName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SIM Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Personal, Office..." {...field} className="bg-secondary/50" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl>
                      <Input placeholder="9876543210" {...field} className="bg-secondary/50" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="operator"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Operator</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-secondary/50">
                          <SelectValue placeholder="Select operator" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {operators.map(op => (
                          <SelectItem key={op.value} value={op.value}>{op.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="simType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SIM Type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-secondary/50">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {simTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="lastRecharge"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Recharge Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} className="bg-secondary/50" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="validityDays"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Validity (Days)</FormLabel>
                    <Select onValueChange={(v) => field.onChange(parseInt(v))} value={field.value.toString()}>
                      <FormControl>
                        <SelectTrigger className="bg-secondary/50">
                          <SelectValue placeholder="Select validity" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {validityOptions.map(opt => (
                          <SelectItem key={opt.value} value={opt.value.toString()}>{opt.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Plan Amount (₹)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        {...field} 
                        onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                        className="bg-secondary/50" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <div className="flex items-center gap-3 h-10">
                      <Switch
                        checked={field.value === 'Active'}
                        onCheckedChange={(checked) => field.onChange(checked ? 'Active' : 'Deactivated')}
                      />
                      <span className="text-sm text-muted-foreground">
                        {field.value}
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Any additional notes..." 
                      {...field} 
                      className="bg-secondary/50 resize-none"
                      rows={2}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                {editingSim ? 'Update SIM' : 'Add SIM'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
