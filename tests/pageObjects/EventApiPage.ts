import type { APIRequestContext, APIResponse } from '@playwright/test';
import { expect } from '@playwright/test';
import { buildUrl, getUniqueEmail, expectApiSuccess } from '../utils/apiUtils';
import { eventPayload } from '../fixtures/payloads';

export interface EventPayload {
  title: string;
  description: string;
  category: string;
  venue: string;
  city: string;
  eventDate: string;
  price: number;
  totalSeats: number;
  imageUrl: string;
}

export interface EventFilters {
  category?: string;
  city?: string;
  page?: number;
  limit?: number;
}

export class EventApiPage {
  private token?: string;

  constructor(private request: APIRequestContext) {}

  setToken(token: string): void {
    this.token = token;
  }

  private getHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.token ?? ''}`,
    };
  }

  async registerUser(email = getUniqueEmail('register'), password = 'Pass@123'): Promise<APIResponse> {
    return this.request.post(buildUrl('/auth/register'), {
      data: {
        email,
        password,
      },
    });
  }

  async loginUser(email: string, password: string): Promise<APIResponse> {
    return this.request.post(buildUrl('/auth/login'), {
      data: {
        email,
        password,
      },
    });
  }

  async getEvents(filters: EventFilters = {}): Promise<APIResponse> {
    return this.request.get(buildUrl('/events'), {
      headers: this.getHeaders(),
      params: {
        ...(filters.category ? { category: filters.category } : {}),
        ...(filters.city ? { city: filters.city } : {}),
        ...(filters.page ? { page: filters.page } : {}),
        ...(filters.limit ? { limit: filters.limit } : {}),
      },
    });
  }

  async createEvent(payload: EventPayload): Promise<APIResponse> {
    return this.request.post(buildUrl('/events'), {
      headers: this.getHeaders(),
      data: payload,
    });
  }

  async getEventById(eventId: number): Promise<APIResponse> {
    return this.request.get(buildUrl(`/events/${eventId}`), {
      headers: this.getHeaders(),
    });
  }

  async updateEvent(eventId: number, payload: EventPayload): Promise<APIResponse> {
    return this.request.put(buildUrl(`/events/${eventId}`), {
      headers: this.getHeaders(),
      data: payload,
    });
  }

  async deleteEvent(eventId: number): Promise<APIResponse> {
    return this.request.delete(buildUrl(`/events/${eventId}`), {
      headers: this.getHeaders(),
    });
  }

  async createEventandVerify(payload: EventPayload = eventPayload()): Promise<any> {
    const eventResponse = await this.createEvent(payload);
    const eventBody = await expectApiSuccess(eventResponse, 201);
    expect(eventBody.message).toBe('Event created successfully');
    expect(eventBody.data).toHaveProperty('id');
    return eventBody;
  }
}
