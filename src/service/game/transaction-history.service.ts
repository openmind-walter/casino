import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import {
  PaginatedGameTransactionResponse,
} from 'src/shared/dto/transaction-history.dto';
import { AuthService } from 'src/shared/service/auth.service';

@Injectable()
export class TransactionHistoryService {
  private readonly baseUrl: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly authService: AuthService,
  ) {
    this.baseUrl = this.configService.getOrThrow<string>('QT_PLATFORM_BASE_URL');
  }

  async searchTransactions(
    playerId?: string,
    from?: string,
    to?: string,
    size: number = 100,
    timeZone?: string,
  ): Promise<PaginatedGameTransactionResponse> {
    try {
      const authResponse = await this.authService.getAccessToken();

      const url = `${this.baseUrl}/v1/game-transactions`;

      const response = await axios.get(url, {
        params: {
          playerId,
          from,
          to,
          size,
        },
        headers: {
          Authorization: `Bearer ${authResponse.access_token}`,
          Accept: 'application/json',
          'Time-Zone': timeZone,
        },
      });
      return response.data
    } catch (err: any) {
      throw new HttpException(
        {
          code: err.response?.data?.code || 'UNKNOWN_ERROR',
          message:
            err.response?.data?.message ||
            err.message ||
            'Failed to fetch game transactions',
        },
        err.response?.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
