import { getCafes } from '@/lib/actions';
import { CafeAdminClient } from '@/components/CafeAdminClient';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default async function AdminPage() {
  const cafes = await getCafes();

  return (
    <main className="container mx-auto p-8 max-w-7xl">
      <Link href="/" className={buttonVariants({ variant: "ghost", className: "mb-6 -ml-4" })}>
        <ChevronLeft className="mr-2 h-4 w-4" /> Back to Home
      </Link>

      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Manage Cafes</h1>
        <p className="text-muted-foreground mt-2">Create, update, and delete cafes.</p>
      </div>

      <CafeAdminClient initialCafes={cafes} />
    </main>
  );
}
