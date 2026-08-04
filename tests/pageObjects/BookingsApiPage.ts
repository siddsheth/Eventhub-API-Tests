import { APIRequestContext, APIResponse } from "@playwright/test";
import { buildUrl, getUniqueEmail, expectApiSuccess } from "../utils/apiUtils";
import { bookingPayload } from "../fixtures/payloads";

export interface BookingPayload {
    eventId: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    quantity: number;
}

export class BookingsApiPage {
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

    async createBooking(payload: BookingPayload): Promise<APIResponse> {
        return this.request.post(buildUrl('/bookings'), {
            headers: this.getHeaders(),
            data: payload,
        });
    }

    async getBookingByRef(bookingRef: string): Promise<APIResponse> {
        return this.request.get(buildUrl(`/bookings/ref/${bookingRef}`), {
            headers: this.getHeaders(),
        });
    }

    async getBookingById(bookingId: number): Promise<APIResponse> {
        return this.request.get(buildUrl(`/bookings/${bookingId}`), {
            headers: this.getHeaders(),
        });
    }

    async deleteBooking(bookingId: number): Promise<APIResponse> {
        return this.request.delete(buildUrl(`/bookings/${bookingId}`), {
            headers: this.getHeaders(),
        });
    }

    async createBookingandVerify(payload: BookingPayload): Promise<any> {
        const bookingResponse = await this.createBooking(payload);
        const bookingBody = await expectApiSuccess(bookingResponse, 201);
        return bookingBody;
    }
}