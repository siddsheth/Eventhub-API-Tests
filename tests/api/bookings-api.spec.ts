import {test, expect} from '@playwright/test';
import {buildUrl, getUniqueEmail, expectApiSuccess, verifyBookingResponse, verifyLookupResponse} from '../utils/apiUtils';
import {AuthApiPage} from '../pageObjects/AuthApiPage';
import {BookingsApiPage, BookingPayload} from '../pageObjects/BookingsApiPage';
import { EventApiPage, EventPayload } from '../pageObjects/EventApiPage';
import { eventPayload, bookingPayload } from '../fixtures/payloads';

// test.describe.configure({ mode: 'serial' });

test.describe('Bookings API tests', () => {
  let token: string;
  let email: string;
  let authApiPage: AuthApiPage;
  let eventId: number;

  test.beforeEach(async ({request}) => {
    authApiPage = new AuthApiPage(request);
    email = getUniqueEmail('eventhub');

    const registerResponse = await authApiPage.registerUser(email, 'Pass@123');
    await expectApiSuccess(registerResponse, 201);

    const loginResponse = await authApiPage.loginUser(email, 'Pass@123');
    const loginBody = await expectApiSuccess(loginResponse, 200);
    token = loginBody.token;
    authApiPage.setToken(token);
  });
  
  test('Get all bookings', async ({request}) => {
    const response = await request.get(buildUrl('/bookings'), {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    const responseBody = await response.json();
    expect(response.status()).toBe(200);
    expect(responseBody).toHaveProperty('success', true);
  });

  test('Create Booking', async ({request}) => {
    const bookingsApiPage = new BookingsApiPage(request);
    const eventApiPage = new EventApiPage(request);
    bookingsApiPage.setToken(token);
    eventApiPage.setToken(token);

    const createEventPayload: EventPayload = {
      ...eventPayload()
    };
    const eventResponseBody = await eventApiPage.createEventandVerify(createEventPayload);
    
    eventId = eventResponseBody.data.id;
    const createBookingPayload: BookingPayload = {
      ...bookingPayload(eventId)
    }
    const bookingResponseBody = await bookingsApiPage.createBookingandVerify(createBookingPayload);

    verifyBookingResponse(createEventPayload, createBookingPayload, eventResponseBody, bookingResponseBody);

    const getResponse = await eventApiPage.getEventById(eventId);
    const getBody = await expectApiSuccess(getResponse, 200);
    expect(getBody.data?.id).toBe(eventId);
    expect(getBody.data?.availableSeats).toBe(createEventPayload.totalSeats - createBookingPayload.quantity);

  });

  test('Lookup Booking by Ref', async ({request}) => {
    const bookingsApiPage = new BookingsApiPage(request);
    const eventApiPage = new EventApiPage(request);
    eventApiPage.setToken(token);
    bookingsApiPage.setToken(token);

    const createEventPayload: EventPayload = {
      ...eventPayload()
    };
    const eventResponseBody = await eventApiPage.createEventandVerify(createEventPayload);
    eventId = eventResponseBody.data.id;

    const createBookingPayload: BookingPayload = {
      ...bookingPayload(eventId)
    }
    const bookingResponseBody = await bookingsApiPage.createBookingandVerify(createBookingPayload);
    const bookingId = bookingResponseBody.data.id;
    const bookingRef = bookingResponseBody.data.bookingRef;
  
    const lookupResponse = await bookingsApiPage.getBookingByRef(bookingRef);
    const lookupBody = await expectApiSuccess(lookupResponse, 200);
    
    verifyLookupResponse(createEventPayload, createBookingPayload, lookupBody, bookingId, bookingRef);
  });

  test('Lookup Booking by ID', async ({request}) => {
    const bookingsApiPage = new BookingsApiPage(request);
    const eventApiPage = new EventApiPage(request);
    eventApiPage.setToken(token);
    bookingsApiPage.setToken(token);

    const createEventPayload: EventPayload = {
      ...eventPayload()
    };
    const eventResponseBody = await eventApiPage.createEventandVerify(createEventPayload);
    eventId = eventResponseBody.data.id;

    const createBookingPayload: BookingPayload = {
      ...bookingPayload(eventId)
    }
    const bookingResponseBody = await bookingsApiPage.createBookingandVerify(createBookingPayload);
    const bookingId = bookingResponseBody.data.id;
    const bookingRef = bookingResponseBody.data.bookingRef;

    const lookupResponse = await bookingsApiPage.getBookingById(bookingId);
    const lookupBody = await expectApiSuccess(lookupResponse, 200);

    verifyLookupResponse(createEventPayload, createBookingPayload, lookupBody, bookingId, bookingRef);
  });

  test('delete Booking by ID', async ({request}) => {
    const bookingsApiPage = new BookingsApiPage(request);
    const eventApiPage = new EventApiPage(request);
    eventApiPage.setToken(token);
    bookingsApiPage.setToken(token);

    const createEventPayload: EventPayload = {
      ...eventPayload()
    };
    const eventResponseBody = await eventApiPage.createEventandVerify(createEventPayload);
    eventId = eventResponseBody.data.id;

    const createBookingPayload: BookingPayload = {
      ...bookingPayload(eventId)
    }
    const bookingResponseBody = await bookingsApiPage.createBookingandVerify(createBookingPayload);
    const bookingId = bookingResponseBody.data.id;

    const deleteResponse = await bookingsApiPage.deleteBooking(bookingId);
    const deleteBody = await expectApiSuccess(deleteResponse, 200);
    expect(deleteBody.message).toBe('Booking cancelled');

    const getResponse = await eventApiPage.getEventById(eventId);
    const getBody = await expectApiSuccess(getResponse, 200);
    expect(getBody.data?.id).toBe(eventId);
    expect(getBody.data?.availableSeats).toBe(createEventPayload.totalSeats);
  });
    
});