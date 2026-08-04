import { test, expect } from '@playwright/test';
import { EventApiPage, type EventPayload } from '../pageObjects/EventApiPage';
import { expectApiSuccess, getUniqueEmail, getUniqueEventTitle } from '../utils/apiUtils';
import { eventPayload } from '../fixtures/payloads';

test.describe('Eventhub API tests', () => {
  let apiPage: EventApiPage;
  let email: string;
  const password = 'Pass@123';

  test.beforeEach(async ({ request }) => {
    apiPage = new EventApiPage(request);
    email = getUniqueEmail('eventhub');

    const registerResponse = await apiPage.registerUser(email, password);
    expect(registerResponse.status()).toBe(201);

    const loginResponse = await apiPage.loginUser(email, password);
    const loginBody = await expectApiSuccess(loginResponse, 200);
    apiPage.setToken(loginBody.token);
  });

  test('should get all events', async () => {
    const response = await apiPage.getEvents();
    const body = await expectApiSuccess(response, 200);
    expect(body.data).toBeDefined();
  });

  test('should create a new event', async () => {
    const payload: EventPayload = {
      ...eventPayload()
    };
    const response = await apiPage.createEvent(payload);
    const body = await expectApiSuccess(response, 201);
    expect(body.message).toBe('Event created successfully');
  });

  test('should retrieve an event by id', async () => {
    const payload: EventPayload = {
      ...eventPayload()
    };

    const createResponse = await apiPage.createEvent(payload);
    const createBody = await expectApiSuccess(createResponse, 201);
    
    const eventId = createBody.data?.id;
    expect(eventId).toBeDefined();

    const getResponse = await apiPage.getEventById(eventId);
    const getBody = await expectApiSuccess(getResponse, 200);
    expect(getBody.data?.id).toBe(eventId);
  });

  test('should update an existing event', async () => {
    const payload: EventPayload = {
      ...eventPayload()
    };

    const createResponse = await apiPage.createEvent(payload);
    const createBody = await expectApiSuccess(createResponse, 201);
    
    const eventId = createBody.data?.id;
    expect(eventId).toBeDefined();

    const updatedPayload: EventPayload = {
      ...payload,
      title: 'Updated API Event - Final',
      description: 'Updated event payload after the initial creation.',
      price: 1400,
    };

    const updateResponse = await apiPage.updateEvent(eventId, updatedPayload);
    const updateBody = await expectApiSuccess(updateResponse, 200);
    expect(updateBody.message).toBe('Event updated successfully');
  });

  test('should delete an existing event', async () => {
    const payload: EventPayload = {
      ...eventPayload()
    };

    const createResponse = await apiPage.createEvent(payload);
    const createBody = await expectApiSuccess(createResponse, 201);
    const eventId = createBody.data?.id;

    expect(eventId).toBeDefined();

    const deleteResponse = await apiPage.deleteEvent(eventId);
    const deleteBody = await expectApiSuccess(deleteResponse, 200);

    expect(deleteBody.message).toBe('Event deleted successfully');
  });
});
