import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Users, 
  Settings, 
  BarChart3, 
  Clock, 
  CheckSquare,
  UserCog,
  CalendarDays
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface NavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeView, onViewChange }) => {
  const { user } = useAuth();

  const getNavigationItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
          { id: 'team', label: 'Team Management', icon: Users },
          { id: 'meetings', label: 'All Meetings', icon: Calendar },
          { id: 'tasks', label: 'Task Management', icon: CheckSquare },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      case 'counsellor':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
          { id: 'availability', label: 'Availability', icon: Clock },
          { id: 'meetings', label: 'My Meetings', icon: Calendar },
          { id: 'profile', label: 'Profile', icon: UserCog },
        ];
      case 'user':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
          { id: 'book', label: 'Book Session', icon: CalendarDays },
          { id: 'meetings', label: 'My Sessions', icon: Calendar },
          { id: 'profile', label: 'Profile', icon: UserCog },
        ];
      default:
        return [];
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <nav className="bg-card border-r border-border w-64 p-4 shadow-[var(--shadow-card)]">
      <div className="space-y-2">
        {navigationItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start transition-all duration-200 ${
                isActive 
                  ? 'bg-gradient-to-r from-primary to-primary-hover text-primary-foreground shadow-[var(--shadow-elegant)]' 
                  : 'hover:bg-accent hover:text-accent-foreground'
              }`}
              onClick={() => onViewChange(item.id)}
            >
              <IconComponent className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </div>
    </nav>
  );
};