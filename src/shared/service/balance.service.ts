import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosError } from 'axios';

export interface BalanceResponse {
  balance: number;
  currency: string;
}

@Injectable()
export class BalanceService {
  
  private readonly baseUrl: string;
  constructor(private readonly configService: ConfigService) {
    this.baseUrl = this.configService.getOrThrow<string>('API_SERVER_URL');
  }

  async getPlayerBalance(USER_ID: string): Promise<BalanceResponse> {
    try {

      const response = await axios.get(`${this.baseUrl}/v1/api/casino/balance/${USER_ID}`, {
        headers: { 'Content-Type': 'application/json' },
      });

      const result = response.data?.result?.[0];
      console.log("this is balance"+JSON.stringify(result))
      if (!result) {
        throw new HttpException(
          { code: 'INVALID_RESPONSE', message: 'Invalid balance response format.' },
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return {
        balance: Number(result.BALANCE),
        currency: result.CURRENCY_CODE,
      };
    } catch (error: unknown) {
      const axiosError = error as AxiosError;

      throw new HttpException(
        axiosError.response?.data || axiosError.message || 'Balance fetch failed',
        axiosError.response?.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
