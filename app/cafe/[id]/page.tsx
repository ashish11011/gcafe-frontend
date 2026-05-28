import { getCafe, getBookings } from '@/lib/actions';
import { notFound } from 'next/navigation';
import { BookingForm } from '@/components/BookingForm';
import { BookingsTable } from '@/components/BookingsTable';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronLeft, MapPin, Users } from 'lucide-react';

export default async function CafePage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const cafe = await getCafe(id);

  if (!cafe) {
    notFound();
  }

  const bookings = await getBookings(id);

  return (
    <main className="container mx-auto p-8 max-w-6xl">
      <Link href="/" className={buttonVariants({ variant: "ghost", className: "mb-6 -ml-4" })}>
        <ChevronLeft className="mr-2 h-4 w-4" /> Back to Cafes
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">{cafe.name}</h1>
            <div className="flex items-center gap-4 text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {cafe.location}, {cafe.city}</span>
              <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {cafe.totalSeats} seats total</span>
              <span className="font-medium text-foreground">₹{cafe.pricePerHour}/hr</span>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Current Bookings</h2>
            <BookingsTable bookings={bookings} cafeId={cafe.id} />
          </div>
        </div>

        <div>
          <div className="sticky top-8">
            <BookingForm cafeId={cafe.id} />
          </div>
        </div>
      </div>
    </main>
  );
}
