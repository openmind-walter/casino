import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosError } from 'axios';

export interface TokenResponse {
  access_token: string;
  expires_in: number;
}

export interface LaunchGameRequest {
  playerId: string;
  displayName: string;
  currency: string;
  country: string;
  lang: string | 'en_US';
  mode: 'real' | 'demo';
  device: 'mobile' | 'desktop';
  walletSessionId?: string;
  returnUrl: string;
}

export interface LaunchGameResponse {
  launchUrl: string;
}

@Injectable()
export class AuthService {
  private readonly authUrl: string;
  private readonly username: string;
  private readonly password: string;

  constructor(private readonly configService: ConfigService) {
    const baseUrl = this.configService.getOrThrow<string>('QT_PLATFORM_BASE_URL');
    const authPath = this.configService.getOrThrow<string>('QT_PLATFORM_AUTH_PATH');
    const launchPath = this.configService.getOrThrow<string>('QT_PLATFORM_BASE_URL'); 
    this.authUrl = `${baseUrl}${authPath}`;
    this.username = this.configService.getOrThrow('QT_PLATFORM_USERNAME');
    this.password = this.configService.getOrThrow('QT_PLATFORM_PASSWORD');
  }

  async getAccessToken(): Promise<TokenResponse> {
    const params = new URLSearchParams({
      grant_type: 'password',
      response_type: 'token',
      username: this.username,
      password: this.password,
    });

    try {
      const response = await axios.post<TokenResponse>(
        `${this.authUrl}?${params.toString()}`,
        null,
        { headers: { Accept: 'application/json' } },
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      if (axiosError.response) {
        throw new HttpException(
          axiosError.response.data as Record<string, any>,
          axiosError.response.status,
        );
      }
      throw new HttpException(
        'QT Platform not available',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
}
