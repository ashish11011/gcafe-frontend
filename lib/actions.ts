'use server'

import { revalidatePath } from 'next/cache';

// this should be in .env, for now i am storing this hard coded to make it live.
const API_BASE = 'https://gcafe-backend.vercel.app';

export interface Cafe {
  id: string;
  name: string;
  location: string;
  city: string;
  pricePerHour: number;
  totalSeats: number;
  createdAt: string;
}

export async function getCafes(city?: string): Promise<Cafe[]> {
  try {
    const url = city && city.trim() !== ''
      ? `${API_BASE}/cafes?city=${encodeURIComponent(city)}`
      : `${API_BASE}/cafes`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error('Failed to get cafes:', error);
    return [];
  }
}

export async function getCafe(id: string): Promise<Cafe | null> {
  try {
    const res = await fetch(`${API_BASE}/cafes/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error('Failed to get cafe:', error);
    return null;
  }
}

export async function getBookings(cafeId: string) {
  try {
    const res = await fetch(`${API_BASE}/bookings/${cafeId}`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error('Failed to get bookings:', error);
    return [];
  }
}

export async function createBooking(data: {
  cafeId: string;
  userName: string;
  date: string;
  timeSlot: string;
  seatsBooked: number;
}) {
  try {
    const payload = {
      cafe_id: Number(data.cafeId),
      user_name: data.userName,
      date: data.date,
      time_slot: data.timeSlot,
      seats_booked: data.seatsBooked
    };

    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const result = await res.json();

    if (!res.ok) {
      return { error: result.message || 'Failed to create booking' };
    }

    revalidatePath(`/cafe/${data.cafeId}`);
    return { success: true, booking: result };
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return { error: 'Failed to create booking: ' + error.message };
  }
}

export async function cancelBooking(id: string, cafeId: string) {
  try {
    const res = await fetch(`${API_BASE}/bookings/${id}`, {
      method: 'DELETE'
    });

    if (!res.ok) {
      return { error: 'Failed to cancel booking' };
    }

    revalidatePath(`/cafe/${cafeId}`);
    return { success: true };
  } catch (error) {
    console.error('Error canceling booking:', error);
    return { error: 'Failed to cancel booking' };
  }
}

export async function createCafe(data: any): Promise<{ error?: string; success?: boolean; cafe?: Cafe }> {
  try {
    const res = await fetch(`${API_BASE}/cafes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (!res.ok) return { error: result.error || 'Failed to create cafe' };
    revalidatePath('/');
    revalidatePath('/admin');
    return { success: true, cafe: result };
  } catch (error: any) {
    return { error: 'Failed to create cafe: ' + error.message };
  }
}

export async function updateCafe(id: string, data: any): Promise<{ error?: string; success?: boolean; cafe?: Cafe }> {
  try {
    const res = await fetch(`${API_BASE}/cafes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (!res.ok) return { error: result.error || 'Failed to update cafe' };
    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath(`/cafe/${id}`);
    return { success: true, cafe: result };
  } catch (error: any) {
    return { error: 'Failed to update cafe: ' + error.message };
  }
}

export async function deleteCafe(id: string): Promise<{ error?: string; success?: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/cafes/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const result = await res.json();
      return { error: result.error || 'Failed to delete cafe' };
    }
    revalidatePath('/');
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    return { error: 'Failed to delete cafe: ' + error.message };
  }
}
