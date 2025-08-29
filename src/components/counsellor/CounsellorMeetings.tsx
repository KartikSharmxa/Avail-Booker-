import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar, Clock, User, Video, FileText, Edit, MessageSquare } from 'lucide-react';

interface Meeting {
  id: string;
  clientName: string;
  clientEmail: string;
  date: string;
  time: string;
  duration: number;
  type: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  meetingLink?: string;
  notes?: string;
  clientNotes?: string;
}

export const CounsellorMeetings: React.FC = () => {
  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: '1',
      clientName: 'John Doe',
      clientEmail: 'john.doe@example.com',
      date: '2024-12-28',
      time: '10:00',
      duration: 60,
      type: 'Initial Consultation',
      status: 'upcoming',
      meetingLink: 'https://meet.example.com/abc123'
    },
    {
      id: '2',
      clientName: 'Emily Davis',
      clientEmail: 'emily.davis@example.com',
      date: '2024-12-28',
      time: '14:00',
      duration: 45,
      type: 'Follow-up Session',
      status: 'upcoming',
      meetingLink: 'https://meet.example.com/xyz789'
    },
    {
      id: '3',
      clientName: 'Sarah Wilson',
      clientEmail: 'sarah.wilson@example.com',
      date: '2024-12-27',
      time: '11:30',
      duration: 60,
      type: 'Therapy Session',
      status: 'completed',
      notes: 'Client showed significant progress in managing anxiety. Discussed coping strategies and assigned homework for next session.',
      clientNotes: 'Feeling more confident about managing stress at work.'
    },
    {
      id: '4',
      clientName: 'Mike Thompson',
      clientEmail: 'mike.thompson@example.com',
      date: '2024-12-29',
      time: '09:00',
      duration: 60,
      type: 'Couples Therapy',
      status: 'upcoming',
      meetingLink: 'https://meet.example.com/couples456'
    }
  ]);

  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [sessionNotes, setSessionNotes] = useState('');
  const [isNotesDialogOpen, setIsNotesDialogOpen] = useState(false);

  const getStatusColor = (status: Meeting['status']) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-500';
      case 'completed': return 'bg-green-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusVariant = (status: Meeting['status']) => {
    switch (status) {
      case 'completed': return 'default';
      case 'cancelled': return 'destructive';
      default: return 'outline';
    }
  };

  const handleAddNotes = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setSessionNotes(meeting.notes || '');
    setIsNotesDialogOpen(true);
  };

  const saveNotes = () => {
    if (selectedMeeting) {
      setMeetings(meetings.map(meeting => 
        meeting.id === selectedMeeting.id 
          ? { ...meeting, notes: sessionNotes }
          : meeting
      ));
      setIsNotesDialogOpen(false);
      setSelectedMeeting(null);
      setSessionNotes('');
    }
  };

  const upcomingMeetings = meetings.filter(m => m.status === 'upcoming');
  const pastMeetings = meetings.filter(m => m.status === 'completed');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Sessions</h1>
          <p className="text-muted-foreground">Manage your upcoming and past sessions</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{upcomingMeetings.length}</p>
            <p className="text-sm text-muted-foreground">Upcoming</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-success">{pastMeetings.length}</p>
            <p className="text-sm text-muted-foreground">Completed</p>
          </div>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Upcoming Sessions</h2>
        {upcomingMeetings.length === 0 ? (
          <Card className="shadow-[var(--shadow-card)]">
            <CardContent className="p-12 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No upcoming sessions</h3>
              <p className="text-muted-foreground">Your schedule is clear for now.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {upcomingMeetings.map((meeting) => (
              <Card key={meeting.id} className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(meeting.status)}`}></div>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{meeting.clientName}</h3>
                          <Badge variant="outline" className="text-xs">
                            {meeting.type}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(meeting.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{meeting.time} ({meeting.duration} min)</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <User className="h-4 w-4" />
                            <span>{meeting.clientEmail}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {meeting.meetingLink && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(meeting.meetingLink, '_blank')}
                          className="bg-gradient-to-r from-primary to-primary-hover text-white hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Join Meeting
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleAddNotes(meeting)}
                      >
                        <FileText className="h-4 w-4 mr-1" />
                        Notes
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Reschedule
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Past Sessions */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Past Sessions</h2>
        <div className="grid gap-4">
          {pastMeetings.map((meeting) => (
            <Card key={meeting.id} className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(meeting.status)}`}></div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold">{meeting.clientName}</h3>
                        <Badge variant={getStatusVariant(meeting.status)} className="text-xs">
                          {meeting.status}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {meeting.type}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(meeting.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{meeting.time} ({meeting.duration} min)</span>
                        </div>
                      </div>
                      {meeting.notes && (
                        <div className="mt-2">
                          <p className="text-sm text-muted-foreground">
                            <strong>Session Notes:</strong> {meeting.notes.substring(0, 100)}...
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddNotes(meeting)}
                    >
                      <FileText className="h-4 w-4 mr-1" />
                      {meeting.notes ? 'View Notes' : 'Add Notes'}
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Client Feedback
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Notes Dialog */}
      <Dialog open={isNotesDialogOpen} onOpenChange={setIsNotesDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Session Notes</DialogTitle>
            <DialogDescription>
              {selectedMeeting && `Session with ${selectedMeeting.clientName} on ${new Date(selectedMeeting.date).toLocaleDateString()}`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedMeeting?.clientNotes && (
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Client's Pre-session Notes:</h4>
                <p className="text-sm">{selectedMeeting.clientNotes}</p>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Session Notes</label>
              <Textarea
                value={sessionNotes}
                onChange={(e) => setSessionNotes(e.target.value)}
                placeholder="Enter your session notes here..."
                rows={8}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsNotesDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={saveNotes}>
                Save Notes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};