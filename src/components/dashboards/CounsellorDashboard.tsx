import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { AvailabilityManager } from '@/components/counsellor/AvailabilityManager';
import { CounsellorMeetings } from '@/components/counsellor/CounsellorMeetings';

interface CounsellorDashboardProps {
  activeView: string;
}

export const CounsellorDashboard: React.FC<CounsellorDashboardProps> = ({ activeView }) => {
  const [stats] = useState({
    todayMeetings: 5,
    weekMeetings: 18,
    totalClients: 45,
    rating: 4.8,
    upcomingMeeting: { time: '2:00 PM', client: 'John D.' }
  });

  if (activeView === 'availability') {
    return <AvailabilityManager />;
  }

  if (activeView === 'meetings') {
    return <CounsellorMeetings />;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Counsellor Dashboard</h1>
          <p className="text-muted-foreground">Manage your sessions and availability</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Next session</p>
          <p className="text-lg font-semibold">{stats.upcomingMeeting.time} with {stats.upcomingMeeting.client}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Sessions</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todayMeetings}</div>
            <p className="text-xs text-muted-foreground">
              2 completed, 3 upcoming
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.weekMeetings}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-success">+15%</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalClients}</div>
            <p className="text-xs text-muted-foreground">
              Active relationships
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rating</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.rating}/5</div>
            <p className="text-xs text-muted-foreground">
              Based on client feedback
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Schedule & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>Your upcoming sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: '10:00 AM', client: 'Sarah Johnson', type: 'Initial Consultation', status: 'upcoming' },
                { time: '11:30 AM', client: 'Mike Chen', type: 'Follow-up', status: 'completed' },
                { time: '2:00 PM', client: 'John Doe', type: 'Therapy Session', status: 'upcoming' },
                { time: '3:30 PM', client: 'Emily Davis', type: 'Group Session', status: 'upcoming' },
              ].map((session, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{session.time}</p>
                    <p className="text-xs text-muted-foreground">{session.client} • {session.type}</p>
                  </div>
                  <Badge variant={session.status === 'completed' ? 'default' : 'outline'}>
                    {session.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your practice</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start bg-gradient-to-r from-primary to-primary-hover hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <Clock className="h-4 w-4 mr-2" />
              Update Availability
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Calendar className="h-4 w-4 mr-2" />
              View All Sessions
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users className="h-4 w-4 mr-2" />
              Client Notes
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <TrendingUp className="h-4 w-4 mr-2" />
              Performance Reports
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};