import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, Star, CalendarDays, MessageSquare } from 'lucide-react';
import { BookingInterface } from '@/components/user/BookingInterface';
import { UserMeetings } from '@/components/user/UserMeetings';

interface UserDashboardProps {
  activeView: string;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ activeView }) => {
  const [stats] = useState({
    totalSessions: 8,
    upcomingSessions: 2,
    favoriteCounsellor: 'Dr. Sarah Johnson',
    lastSession: '2024-12-25',
    nextSession: { date: '2024-12-30', time: '10:00 AM', counsellor: 'Dr. Sarah Johnson' }
  });

  if (activeView === 'book') {
    return <BookingInterface />;
  }

  if (activeView === 'meetings') {
    return <UserMeetings />;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Dashboard</h1>
          <p className="text-muted-foreground">Track your counseling journey and book sessions</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-primary-hover hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CalendarDays className="h-4 w-4 mr-2" />
          Book New Session
        </Button>
      </div>

      {/* Next Session Card */}
      {stats.nextSession && (
        <Card className="shadow-[var(--shadow-card)] border-l-4 border-l-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Your Next Session</h3>
                <div className="flex items-center space-x-4 text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(stats.nextSession.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{stats.nextSession.time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{stats.nextSession.counsellor}</span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  Reschedule
                </Button>
                <Button size="sm" className="bg-gradient-to-r from-secondary to-secondary-hover">
                  Join Session
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSessions}</div>
            <p className="text-xs text-muted-foreground">
              Completed counseling sessions
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.upcomingSessions}</div>
            <p className="text-xs text-muted-foreground">
              Sessions scheduled
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Favorite Counsellor</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold truncate">{stats.favoriteCounsellor}</div>
            <p className="text-xs text-muted-foreground">
              Most sessions with
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Session</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">{new Date(stats.lastSession).toLocaleDateString()}</div>
            <p className="text-xs text-muted-foreground">
              Recent session date
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
            <CardDescription>Your latest counseling sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { 
                  counsellor: 'Dr. Sarah Johnson', 
                  date: '2024-12-25', 
                  type: 'Individual Therapy', 
                  rating: 5,
                  notes: 'Great progress on anxiety management techniques' 
                },
                { 
                  counsellor: 'Dr. Mike Chen', 
                  date: '2024-12-20', 
                  type: 'Follow-up Session', 
                  rating: 4,
                  notes: 'Discussed coping strategies for work stress' 
                },
                { 
                  counsellor: 'Dr. Sarah Johnson', 
                  date: '2024-12-15', 
                  type: 'Initial Consultation', 
                  rating: 5,
                  notes: 'Excellent first session, felt very comfortable' 
                }
              ].map((session, index) => (
                <div key={index} className="flex items-start justify-between p-3 rounded-lg bg-muted/50">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium">{session.counsellor}</p>
                      <Badge variant="outline" className="text-xs">{session.type}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{new Date(session.date).toLocaleDateString()}</p>
                    <p className="text-xs text-muted-foreground italic">"{session.notes}"</p>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-3 w-3 ${i < session.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your sessions and profile</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start bg-gradient-to-r from-primary to-primary-hover hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <CalendarDays className="h-4 w-4 mr-2" />
              Book New Session
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Calendar className="h-4 w-4 mr-2" />
              View All Sessions
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <User className="h-4 w-4 mr-2" />
              Browse Counsellors
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <MessageSquare className="h-4 w-4 mr-2" />
              Session Feedback
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Star className="h-4 w-4 mr-2" />
              Rate Sessions
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Wellness Progress */}
      <Card className="shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle>Your Wellness Journey</CardTitle>
          <CardDescription>Track your progress over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">85%</div>
              <p className="text-sm text-muted-foreground">Overall Progress</p>
              <div className="w-full bg-muted rounded-full h-2 mt-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">12</div>
              <p className="text-sm text-muted-foreground">Weeks Active</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success mb-2">4.8</div>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};