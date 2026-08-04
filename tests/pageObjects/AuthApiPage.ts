import {APIRequestContext, APIResponse} from '@playwright/test';
import {buildUrl, getUniqueEmail} from '../utils/apiUtils';

export class AuthApiPage {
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
}