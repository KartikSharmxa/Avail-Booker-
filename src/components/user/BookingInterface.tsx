import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, Star, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';

interface Counsellor {
  id: string;
  name: string;
  specialties: string[];
  rating: number;
  experience: string;
  bio: string;
  availability: { date: string; slots: string[] }[];
}

export const BookingInterface: React.FC = () => {
  const [step, setStep] = useState<'counsellors' | 'calendar' | 'confirmation'>('counsellors');
  const [selectedCounsellor, setSelectedCounsellor] = useState<Counsellor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [sessionNotes, setSessionNotes] = useState<string>('');

  const counsellors: Counsellor[] = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialties: ['Anxiety', 'Depression', 'Stress Management'],
      rating: 4.9,
      experience: '8 years',
      bio: 'Specialized in cognitive behavioral therapy with extensive experience in anxiety and depression treatment.',
      availability: [
        { date: '2024-12-30', slots: ['09:00', '10:00', '14:00', '15:00'] },
        { date: '2024-12-31', slots: ['09:00', '11:00', '14:00'] },
        { date: '2025-01-02', slots: ['10:00', '15:00', '16:00'] }
      ]
    },
    {
      id: '2',
      name: 'Dr. Mike Chen',
      specialties: ['Relationship Counseling', 'Family Therapy', 'Communication'],
      rating: 4.8,
      experience: '6 years',
      bio: 'Expert in relationship dynamics and family therapy with a focus on communication skills.',
      availability: [
        { date: '2024-12-30', slots: ['11:00', '13:00', '16:00'] },
        { date: '2024-12-31', slots: ['10:00', '15:00'] },
        { date: '2025-01-02', slots: ['09:00', '11:00', '14:00'] }
      ]
    },
    {
      id: '3',
      name: 'Dr. Emily Rodriguez',
      specialties: ['Trauma Recovery', 'PTSD', 'Mindfulness'],
      rating: 4.9,
      experience: '10 years',
      bio: 'Trauma specialist with expertise in PTSD recovery and mindfulness-based therapy approaches.',
      availability: [
        { date: '2024-12-30', slots: ['08:00', '12:00', '17:00'] },
        { date: '2025-01-02', slots: ['08:00', '13:00', '16:00'] },
        { date: '2025-01-03', slots: ['09:00', '14:00', '15:00'] }
      ]
    }
  ];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleCounsellorSelect = (counsellor: Counsellor) => {
    setSelectedCounsellor(counsellor);
    setStep('calendar');
  };

  const handleTimeSelect = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setStep('confirmation');
  };

  const handleBooking = () => {
    // Here you would make the API call to book the session
    console.log('Booking session:', {
      counsellor: selectedCounsellor?.id,
      date: selectedDate,
      time: selectedTime,
      notes: sessionNotes
    });
    
    // Reset form
    setStep('counsellors');
    setSelectedCounsellor(null);
    setSelectedDate('');
    setSelectedTime('');
    setSessionNotes('');
  };

  if (step === 'counsellors') {
    return (
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Book a Session</h1>
          <p className="text-muted-foreground">Choose a counsellor that best fits your needs</p>
        </div>

        <div className="grid gap-6">
          {counsellors.map((counsellor) => (
            <Card key={counsellor.id} className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 cursor-pointer"
                  onClick={() => handleCounsellorSelect(counsellor)}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Avatar className="h-16 w-16 border-2 border-primary/20">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white font-semibold text-lg">
                      {getInitials(counsellor.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{counsellor.name}</h3>
                        <p className="text-muted-foreground">{counsellor.experience} experience</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{counsellor.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{counsellor.bio}</p>
                    <div className="flex flex-wrap gap-2">
                      {counsellor.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Next available: {counsellor.availability[0]?.date && new Date(counsellor.availability[0].date).toLocaleDateString()}
                      </div>
                      <Button className="bg-gradient-to-r from-primary to-primary-hover hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
                        Select Counsellor
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (step === 'calendar' && selectedCounsellor) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={() => setStep('counsellors')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Select Date & Time</h1>
            <p className="text-muted-foreground">Book with {selectedCounsellor.name}</p>
          </div>
        </div>

        <div className="grid gap-6">
          {selectedCounsellor.availability.map((day, index) => (
            <Card key={index} className="shadow-[var(--shadow-card)]">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(day.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {day.slots.map((time) => (
                    <Button
                      key={time}
                      variant="outline"
                      className="justify-start hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                      onClick={() => handleTimeSelect(day.date, time)}
                    >
                      <Clock className="h-4 w-4 mr-2" />
                      {time}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (step === 'confirmation' && selectedCounsellor) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={() => setStep('calendar')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Confirm Booking</h1>
            <p className="text-muted-foreground">Review your session details</p>
          </div>
        </div>

        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Session Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
              <Avatar className="h-12 w-12 border-2 border-primary/20">
                <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white font-semibold">
                  {getInitials(selectedCounsellor.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{selectedCounsellor.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedCounsellor.specialties.join(', ')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Date</label>
                <div className="flex items-center space-x-2 p-2 bg-muted/50 rounded">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(selectedDate).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Time</label>
                <div className="flex items-center space-x-2 p-2 bg-muted/50 rounded">
                  <Clock className="h-4 w-4" />
                  <span>{selectedTime}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Session Notes (Optional)</label>
              <Textarea
                value={sessionNotes}
                onChange={(e) => setSessionNotes(e.target.value)}
                placeholder="Let your counsellor know what you'd like to focus on..."
                rows={4}
              />
            </div>

            <div className="flex space-x-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setStep('calendar')}
              >
                Modify Booking
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-secondary to-secondary-hover hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
                onClick={handleBooking}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Confirm Booking
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};