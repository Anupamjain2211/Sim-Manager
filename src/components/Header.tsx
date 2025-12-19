import { Smartphone, Plus, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  alertCount: number;
  onAddClick: () => void;
  onAlertClick: () => void;
}

export const Header = ({ alertCount, onAddClick, onAlertClick }: HeaderProps) => {
  return (
    <header className="border-b border-border/50 bg-card/50 backdrop-blur-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20 glow-effect">
              <Smartphone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold gradient-text">
                SIM Manager
              </h1>
              <p className="text-xs text-muted-foreground">
                Track your mobile recharges
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onAlertClick}
              className="relative"
            >
              <Bell className="w-5 h-5" />
              {alertCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-status-warning text-primary-foreground text-xs"
                >
                  {alertCount}
                </Badge>
              )}
            </Button>
            <Button onClick={onAddClick} className="gap-2">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add SIM</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
