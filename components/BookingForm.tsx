'use client';

import { useState } from 'react';
import { createBooking } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export function BookingForm({ cafeId }: { cafeId: string }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      cafeId,
      userName: formData.get('userName') as string,
      date: formData.get('date') as string,
      timeSlot: formData.get('timeSlot') as string,
      seatsBooked: parseInt(formData.get('seatsBooked') as string, 10),
    };

    const res = await createBooking(data);

    if (res.error) {
      toast.error(res.error);
    } else {
      toast.success('Booking created successfully!');
      (e.target as HTMLFormElement).reset();
    }

    setLoading(false);
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let i = 10; i <= 22; i++) {
      slots.push(`${i.toString().padStart(2, '0')}:00-${(i + 1).toString().padStart(2, '0')}:00`);
    }
    return slots;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Book a Seat</CardTitle>
        <CardDescription>Select a date and time slot.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userName">Name</Label>
            <Input id="userName" name="userName" required placeholder="John Doe" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input id="date" name="date" type="date" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeSlot">Time Slot</Label>
            <Select name="timeSlot" required>
              <SelectTrigger>
                <SelectValue placeholder="Select a time slot" />
              </SelectTrigger>
              <SelectContent>
                {generateTimeSlots().map((slot) => (
                  <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="seatsBooked">Seats</Label>
            <Input id="seatsBooked" name="seatsBooked" type="number" min="1" required defaultValue={1} />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Booking...' : 'Book Now'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
