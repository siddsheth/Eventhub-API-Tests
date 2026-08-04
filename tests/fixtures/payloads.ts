import {getUniqueEventTitle} from '../utils/apiUtils';

export function eventPayload(overrides ={}) {
  return {
    title: getUniqueEventTitle(),
    description: 'A premier technology conference.',
    category: 'Conference',
    venue: 'Bangalore International Centre',
    city: 'Bangalore',
    eventDate: '2027-06-15T09:00:00.000Z',
    price: 1500,
    totalSeats: 10,
    imageUrl: 'https://example.com/banner.jpg',
  };
}

export function bookingPayload(eventId: number, overrides = {}) {
  return {
    eventId: eventId,
    customerName: 'Alice Johnson',
    customerEmail: 'alice.johnson@example.com',
    customerPhone: '555-1234-5678',
    quantity: 2,
  };
}