import { getCafes } from '@/lib/actions';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { MapPin, Users } from 'lucide-react';

export default async function Home() {
  const cafes = await getCafes();

  return (
    <main className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">PlayGG Cafes</h1>
        <Link href="/admin" className={buttonVariants({ variant: "outline" })}>
          Manage Cafes
        </Link>
      </div>

      {cafes.length === 0 ? (
        <div className="text-center text-muted-foreground p-12 border rounded-lg border-dashed">
          No cafes found. <Link href="/admin" className="text-primary hover:underline">Go to Admin page</Link> to add some cafes to the database.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cafes.map((cafe) => (
            <Card key={cafe.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{cafe.name}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> {cafe.location}, {cafe.city}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-sm font-medium">₹{cafe.pricePerHour}/hr</div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" /> {cafe.totalSeats} seats
                  </div>
                </div>
                <Link href={`/cafe/${cafe.id}`} className={buttonVariants({ className: "w-full" })}>
                  View Details & Book
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
