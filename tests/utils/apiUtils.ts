import { expect, type APIResponse } from '@playwright/test';

export const BASE_URL = process.env.API_BASE_URL ?? 'https://api.eventhub.rahulshettyacademy.com/api';

export function buildUrl(path: string): string {
  return `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function expectApiSuccess(response: APIResponse, expectedStatus = 200) {
  const body = await response.json();
  expect(response.status()).toBe(expectedStatus);
  expect(body).toHaveProperty('success', true);
  return body;
}

export function getUniqueEmail(prefix = 'user'): string {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`;
}
export function getUniqueEventTitle(prefix = 'Event'): string {
  return `${prefix} ${Date.now()} ${Math.floor(Math.random() * 1000)}`;
}

export function verifyBookingResponse(createEventPayload: any, createBookingPayload: any, eventResponseBody: any, bookingResponseBody: any) {
  expect(bookingResponseBody.data).toHaveProperty('eventId', createBookingPayload.eventId);
  expect(bookingResponseBody.data).toHaveProperty('customerName', createBookingPayload.customerName);
  expect(bookingResponseBody.data).toHaveProperty('customerEmail', createBookingPayload.customerEmail);
  expect(bookingResponseBody.data).toHaveProperty('customerPhone', createBookingPayload.customerPhone);
  expect(bookingResponseBody.data).toHaveProperty('quantity', createBookingPayload.quantity);
  expect(bookingResponseBody.data.totalPrice).toBe(String(createBookingPayload.quantity * createEventPayload.price));
  expect(bookingResponseBody.data).toHaveProperty('status', 'confirmed');

  expect(bookingResponseBody.data.event).toHaveProperty('title', createEventPayload.title);
  expect(bookingResponseBody.data.event).toHaveProperty('description', createEventPayload.description);
  expect(bookingResponseBody.data.event).toHaveProperty('totalSeats', createEventPayload.totalSeats);
  expect(bookingResponseBody.data.event.availableSeats).toBe(eventResponseBody.data.availableSeats);
}

export function verifyLookupResponse(createEventPayload: any, createBookingPayload: any, lookupBody: any, bookingId: number, bookingRef: string) {
  expect(lookupBody.data).toHaveProperty('bookingRef', bookingRef);
  expect(lookupBody.data).toHaveProperty('id', bookingId);
  expect(lookupBody.data).toHaveProperty('customerName', createBookingPayload.customerName);
  expect(lookupBody.data).toHaveProperty('customerEmail', createBookingPayload.customerEmail);
  expect(lookupBody.data).toHaveProperty('customerPhone', createBookingPayload.customerPhone);
  expect(lookupBody.data).toHaveProperty('quantity', createBookingPayload.quantity);
  expect(lookupBody.data.totalPrice).toBe(String(createBookingPayload.quantity * createEventPayload.price));
  expect(lookupBody.data).toHaveProperty('status', 'confirmed');
}