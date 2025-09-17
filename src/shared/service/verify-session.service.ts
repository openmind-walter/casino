import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosError } from 'axios';

export interface SessionDataRequest {
  USER_ID: string;
  SESSION_ID: string;
}

@Injectable()
export class VerifySessionService {
  private readonly apiServerUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.apiServerUrl = this.configService.getOrThrow<string>('API_SERVER_URL');
  }

  async verifySession(data: SessionDataRequest): Promise<any> {
    try {
      const sessionUrl = `${this.apiServerUrl}/v1/api/casino/user_session`;

      const response = await axios.post<any>(sessionUrl, data, {
        headers: { 'Content-Type': 'application/json' },
      });

      return response.data.result[0];
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<any>;
        throw new HttpException(
          axiosError.response?.data ?? 'Session verification failed',
          axiosError.response?.status ?? HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      throw error;
    }
  }
}
