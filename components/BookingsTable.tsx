'use client';

import { cancelBooking } from '@/lib/actions';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type Booking = {
  id: string;
  userName: string;
  date: string;
  timeSlot: string;
  seatsBooked: number;
  status: string;
  cafeId: string;
};

export function BookingsTable({ bookings, cafeId }: { bookings: Booking[], cafeId: string }) {
  
  const handleCancel = async (id: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    const res = await cancelBooking(id, cafeId);
    if (res.error) {
      toast.error(res.error);
    } else {
      toast.success('Booking canceled');
    }
  };

  if (bookings.length === 0) {
    return <div className="text-muted-foreground p-4 text-center border rounded-lg">No bookings yet.</div>;
  }

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Time Slot</TableHead>
            <TableHead>Seats</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((b) => (
            <TableRow key={b.id}>
              <TableCell className="font-medium">{b.userName}</TableCell>
              <TableCell>{b.date}</TableCell>
              <TableCell>{b.timeSlot}</TableCell>
              <TableCell>{b.seatsBooked}</TableCell>
              <TableCell className="capitalize">{b.status}</TableCell>
              <TableCell>
                <Button variant="destructive" size="sm" onClick={() => handleCancel(b.id)}>
                  Cancel
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
