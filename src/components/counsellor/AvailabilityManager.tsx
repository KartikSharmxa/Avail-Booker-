import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Calendar, Clock, Plus, Trash2, Edit } from 'lucide-react';

interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

interface DayAvailability {
  day: string;
  date: string;
  isEnabled: boolean;
  timeSlots: TimeSlot[];
}

export const AvailabilityManager: React.FC = () => {
  const [weeklyAvailability, setWeeklyAvailability] = useState<DayAvailability[]>([
    {
      day: 'Monday',
      date: '2024-12-30',
      isEnabled: true,
      timeSlots: [
        { id: '1', startTime: '09:00', endTime: '10:00', isAvailable: true },
        { id: '2', startTime: '10:00', endTime: '11:00', isAvailable: true },
        { id: '3', startTime: '14:00', endTime: '15:00', isAvailable: false },
        { id: '4', startTime: '15:00', endTime: '16:00', isAvailable: true },
      ]
    },
    {
      day: 'Tuesday',
      date: '2024-12-31',
      isEnabled: true,
      timeSlots: [
        { id: '5', startTime: '09:00', endTime: '10:00', isAvailable: true },
        { id: '6', startTime: '11:00', endTime: '12:00', isAvailable: true },
        { id: '7', startTime: '14:00', endTime: '15:00', isAvailable: true },
      ]
    },
    {
      day: 'Wednesday',
      date: '2025-01-01',
      isEnabled: false,
      timeSlots: []
    },
    {
      day: 'Thursday',
      date: '2025-01-02',
      isEnabled: true,
      timeSlots: [
        { id: '8', startTime: '10:00', endTime: '11:00', isAvailable: true },
        { id: '9', startTime: '15:00', endTime: '16:00', isAvailable: true },
      ]
    },
    {
      day: 'Friday',
      date: '2025-01-03',
      isEnabled: true,
      timeSlots: [
        { id: '10', startTime: '09:00', endTime: '10:00', isAvailable: true },
        { id: '11', startTime: '10:00', endTime: '11:00', isAvailable: true },
        { id: '12', startTime: '11:00', endTime: '12:00', isAvailable: true },
      ]
    },
    {
      day: 'Saturday',
      date: '2025-01-04',
      isEnabled: false,
      timeSlots: []
    },
    {
      day: 'Sunday',
      date: '2025-01-05',
      isEnabled: false,
      timeSlots: []
    }
  ]);

  const toggleDayAvailability = (dayIndex: number) => {
    setWeeklyAvailability(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { ...day, isEnabled: !day.isEnabled, timeSlots: !day.isEnabled ? [] : day.timeSlots }
        : day
    ));
  };

  const toggleTimeSlot = (dayIndex: number, slotId: string) => {
    setWeeklyAvailability(prev => prev.map((day, index) => 
      index === dayIndex 
        ? {
            ...day,
            timeSlots: day.timeSlots.map(slot => 
              slot.id === slotId ? { ...slot, isAvailable: !slot.isAvailable } : slot
            )
          }
        : day
    ));
  };

  const addTimeSlot = (dayIndex: number) => {
    const newSlot: TimeSlot = {
      id: Date.now().toString(),
      startTime: '09:00',
      endTime: '10:00',
      isAvailable: true
    };

    setWeeklyAvailability(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { ...day, timeSlots: [...day.timeSlots, newSlot] }
        : day
    ));
  };

  const removeTimeSlot = (dayIndex: number, slotId: string) => {
    setWeeklyAvailability(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { ...day, timeSlots: day.timeSlots.filter(slot => slot.id !== slotId) }
        : day
    ));
  };

  const getTotalAvailableSlots = () => {
    return weeklyAvailability.reduce((total, day) => 
      total + day.timeSlots.filter(slot => slot.isAvailable).length, 0
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Availability Management</h1>
          <p className="text-muted-foreground">Set your weekly schedule and available time slots</p>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{getTotalAvailableSlots()}</p>
              <p className="text-sm text-muted-foreground">Available slots</p>
            </div>
            <Button className="bg-gradient-to-r from-secondary to-secondary-hover hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Active Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {weeklyAvailability.filter(day => day.isEnabled).length}/7
            </div>
            <p className="text-xs text-muted-foreground">Days available this week</p>
          </CardContent>
        </Card>
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Booked Slots</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {weeklyAvailability.reduce((total, day) => 
                total + day.timeSlots.filter(slot => !slot.isAvailable).length, 0
              )}
            </div>
            <p className="text-xs text-muted-foreground">Slots with bookings</p>
          </CardContent>
        </Card>
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Next Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">Monday 9:00 AM</div>
            <p className="text-xs text-muted-foreground">Earliest open slot</p>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Schedule */}
      <div className="space-y-4">
        {weeklyAvailability.map((day, dayIndex) => (
          <Card key={day.day} className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <CardTitle className="text-lg">{day.day}</CardTitle>
                    <CardDescription>{new Date(day.date).toLocaleDateString()}</CardDescription>
                  </div>
                  <Switch
                    checked={day.isEnabled}
                    onCheckedChange={() => toggleDayAvailability(dayIndex)}
                  />
                </div>
                {day.isEnabled && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addTimeSlot(dayIndex)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Slot
                  </Button>
                )}
              </div>
            </CardHeader>
            {day.isEnabled && (
              <CardContent>
                {day.timeSlots.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Clock className="h-8 w-8 mx-auto mb-2" />
                    <p>No time slots set for this day</p>
                    <p className="text-sm">Click "Add Slot" to create availability</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {day.timeSlots.map((slot) => (
                      <div
                        key={slot.id}
                        className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                          slot.isAvailable 
                            ? 'border-success bg-success/5 hover:bg-success/10' 
                            : 'border-warning bg-warning/5 hover:bg-warning/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4" />
                            <span className="font-medium">
                              {slot.startTime} - {slot.endTime}
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Switch
                              checked={slot.isAvailable}
                              onCheckedChange={() => toggleTimeSlot(dayIndex, slot.id)}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeTimeSlot(dayIndex, slot.id)}
                              className="h-6 w-6 p-0 hover:bg-destructive hover:text-destructive-foreground"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="mt-2">
                          <Badge 
                            variant={slot.isAvailable ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {slot.isAvailable ? 'Available' : 'Booked'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};