import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar, Clock, User, Video, Star, MessageSquare, Edit, X } from 'lucide-react';

interface Meeting {
  id: string;
  counsellorName: string;
  date: string;
  time: string;
  duration: number;
  type: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  meetingLink?: string;
  userNotes?: string;
  rating?: number;
  feedback?: string;
}

export const UserMeetings: React.FC = () => {
  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: '1',
      counsellorName: 'Dr. Sarah Johnson',
      date: '2024-12-30',
      time: '10:00',
      duration: 60,
      type: 'Individual Therapy',
      status: 'upcoming',
      meetingLink: 'https://meet.example.com/abc123',
      userNotes: 'Would like to discuss work-related anxiety and stress management techniques.'
    },
    {
      id: '2',
      counsellorName: 'Dr. Mike Chen',
      date: '2025-01-02',
      time: '14:00',
      duration: 45,
      type: 'Follow-up Session',
      status: 'upcoming',
      meetingLink: 'https://meet.example.com/xyz789'
    },
    {
      id: '3',
      counsellorName: 'Dr. Sarah Johnson',
      date: '2024-12-25',
      time: '11:30',
      duration: 60,
      type: 'Individual Therapy',
      status: 'completed',
      rating: 5,
      feedback: 'Excellent session! Dr. Johnson provided very helpful coping strategies.',
      userNotes: 'Discussed holiday stress and family dynamics.'
    },
    {
      id: '4',
      counsellorName: 'Dr. Emily Rodriguez',
      date: '2024-12-20',
      time: '15:00',
      duration: 60,
      type: 'Initial Consultation',
      status: 'completed',
      rating: 4,
      feedback: 'Good first session, felt comfortable discussing my concerns.',
      userNotes: 'Initial assessment for anxiety and sleep issues.'
    }
  ]);

  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [isRatingDialogOpen, setIsRatingDialogOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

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

  const handleRateSession = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setRating(meeting.rating || 0);
    setFeedback(meeting.feedback || '');
    setIsRatingDialogOpen(true);
  };

  const saveFeedback = () => {
    if (selectedMeeting) {
      setMeetings(meetings.map(meeting => 
        meeting.id === selectedMeeting.id 
          ? { ...meeting, rating, feedback }
          : meeting
      ));
      setIsRatingDialogOpen(false);
      setSelectedMeeting(null);
      setRating(0);
      setFeedback('');
    }
  };

  const cancelMeeting = (meetingId: string) => {
    setMeetings(meetings.map(meeting => 
      meeting.id === meetingId 
        ? { ...meeting, status: 'cancelled' as const }
        : meeting
    ));
  };

  const upcomingMeetings = meetings.filter(m => m.status === 'upcoming');
  const pastMeetings = meetings.filter(m => m.status === 'completed');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Sessions</h1>
          <p className="text-muted-foreground">View and manage your counseling sessions</p>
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
              <p className="text-muted-foreground mb-4">Book a new session to get started.</p>
              <Button className="bg-gradient-to-r from-primary to-primary-hover">
                Book Session
              </Button>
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
                          <h3 className="font-semibold">{meeting.counsellorName}</h3>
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
                        {meeting.userNotes && (
                          <div className="mt-2">
                            <p className="text-sm text-muted-foreground">
                              <strong>Your notes:</strong> {meeting.userNotes}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {meeting.meetingLink && (
                        <Button
                          size="sm"
                          onClick={() => window.open(meeting.meetingLink, '_blank')}
                          className="bg-gradient-to-r from-primary to-primary-hover hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Join
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Reschedule
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => cancelMeeting(meeting.id)}
                        className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      >
                        <X className="h-4 w-4 mr-1" />
                        Cancel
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
                        <h3 className="font-semibold">{meeting.counsellorName}</h3>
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
                        {meeting.rating && (
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span>{meeting.rating}/5</span>
                          </div>
                        )}
                      </div>
                      {meeting.feedback && (
                        <div className="mt-2">
                          <p className="text-sm text-muted-foreground italic">
                            "{meeting.feedback}"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRateSession(meeting)}
                    >
                      <Star className="h-4 w-4 mr-1" />
                      {meeting.rating ? 'Update Rating' : 'Rate Session'}
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Book Again
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Rating Dialog */}
      <Dialog open={isRatingDialogOpen} onOpenChange={setIsRatingDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Rate Your Session</DialogTitle>
            <DialogDescription>
              {selectedMeeting && `How was your session with ${selectedMeeting.counsellorName}?`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Rating</label>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="transition-colors duration-200"
                  >
                    <Star 
                      className={`h-8 w-8 ${
                        star <= rating 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300 hover:text-yellow-200'
                      }`} 
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Feedback (Optional)</label>
              <Textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your experience..."
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsRatingDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={saveFeedback} disabled={rating === 0}>
                Save Rating
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};