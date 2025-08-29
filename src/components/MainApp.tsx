import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/layout/Header';
import { Navigation } from '@/components/layout/Navigation';
import { AdminDashboard } from '@/components/dashboards/AdminDashboard';
import { CounsellorDashboard } from '@/components/dashboards/CounsellorDashboard';
import { UserDashboard } from '@/components/dashboards/UserDashboard';

export const MainApp: React.FC = () => {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState('dashboard');

  const renderDashboard = () => {
    switch (user?.role) {
      case 'admin':
        return <AdminDashboard activeView={activeView} />;
      case 'counsellor':
        return <CounsellorDashboard activeView={activeView} />;
      case 'user':
        return <UserDashboard activeView={activeView} />;
      default:
        return <div>Unknown user role</div>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Navigation activeView={activeView} onViewChange={setActiveView} />
        <main className="flex-1 overflow-auto">
          {renderDashboard()}
        </main>
      </div>
    </div>
  );
};