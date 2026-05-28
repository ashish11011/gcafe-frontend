'use client';

import { useState } from 'react';
import { createCafe, updateCafe, deleteCafe } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';

type Cafe = {
  id: string;
  name: string;
  location: string;
  city: string;
  pricePerHour: number;
  totalSeats: number;
};

export function CafeAdminClient({ initialCafes }: { initialCafes: Cafe[] }) {
  const [cafes, setCafes] = useState(initialCafes);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      location: formData.get('location') as string,
      city: formData.get('city') as string,
      pricePerHour: parseInt(formData.get('pricePerHour') as string, 10),
      totalSeats: parseInt(formData.get('totalSeats') as string, 10),
    };

    if (editingId) {
      const res = await updateCafe(editingId, data);
      if (res.error) {
        toast.error(res.error);
      } else {
        toast.success('Cafe updated');
        setEditingId(null);
        (e.target as HTMLFormElement).reset();
        if (res.cafe) {
          setCafes(cafes.map(c => c.id === editingId ? res.cafe! : c));
        }
      }
    } else {
      const res = await createCafe(data);
      if (res.error) {
        toast.error(res.error);
      } else {
        toast.success('Cafe created');
        (e.target as HTMLFormElement).reset();
        if (res.cafe) {
          setCafes([...cafes, res.cafe]);
        }
      }
    }
    
    setLoading(false);
  };

  const handleEdit = (cafe: Cafe) => {
    setEditingId(cafe.id);
    const form = document.getElementById('cafe-form') as HTMLFormElement;
    if (form) {
      (form.elements.namedItem('name') as HTMLInputElement).value = cafe.name;
      (form.elements.namedItem('location') as HTMLInputElement).value = cafe.location;
      (form.elements.namedItem('city') as HTMLInputElement).value = cafe.city;
      (form.elements.namedItem('pricePerHour') as HTMLInputElement).value = cafe.pricePerHour.toString();
      (form.elements.namedItem('totalSeats') as HTMLInputElement).value = cafe.totalSeats.toString();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this cafe?')) return;
    const res = await deleteCafe(id);
    if (res.error) {
      toast.error(res.error);
    } else {
      toast.success('Cafe deleted');
      setCafes(cafes.filter(c => c.id !== id));
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    const form = document.getElementById('cafe-form') as HTMLFormElement;
    if (form) form.reset();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? 'Edit Cafe' : 'Add Cafe'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form id="cafe-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" name="location" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" name="city" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pricePerHour">Price/Hour</Label>
                  <Input id="pricePerHour" name="pricePerHour" type="number" min="1" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="totalSeats">Total Seats</Label>
                  <Input id="totalSeats" name="totalSeats" type="number" min="1" required />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Saving...' : editingId ? 'Update Cafe' : 'Add Cafe'}
                </Button>
                {editingId && (
                  <Button type="button" variant="outline" onClick={handleCancelEdit} disabled={loading}>
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Seats</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cafes.map(cafe => (
                <TableRow key={cafe.id}>
                  <TableCell className="font-medium">{cafe.name}</TableCell>
                  <TableCell>{cafe.location}</TableCell>
                  <TableCell>{cafe.city}</TableCell>
                  <TableCell>₹{cafe.pricePerHour}/hr</TableCell>
                  <TableCell>{cafe.totalSeats}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(cafe)}>Edit</Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(cafe.id)}>Delete</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {cafes.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-4">No cafes found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
