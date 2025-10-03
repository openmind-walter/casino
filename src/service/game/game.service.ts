import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { AuthService } from 'src/shared/service/auth.service';

@Injectable()
export class GamesService {
  private readonly baseUrl: string;

  constructor(private readonly configService: ConfigService, private readonly authService: AuthService) {
    this.baseUrl =
      this.configService.get<string>('QT_PLATFORM_URL') ||
      'https://casino-qt-uat.bookiekit.net';
  }

  async fetchGames(
    params: Record<string, any> = {},
  ): Promise<any> {
    try {
      const queryParams = {
        size: params.size ?? 100,
        currencies: params.currencies ?? 'USD,CNY',
        languages: params.languages ?? 'en_US',
        includeFields:
          params.includeFields ??
          'id,name,currencies,images,category',
        gameTypes: params.gameTypes,
        sortBy: params.sortBy ?? 'popularity',
        orderBy: params.orderBy ?? 'DESC',
        ...params, 
      };

      const tokenData = await this.authService.getAccessToken();

      const response = await axios.get(`${this.baseUrl}/v2/games`, {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          'Time-Zone': 'UTC',
          'Accept-Language': 'en-US',
          Accept: 'application/json',
        },
        params: queryParams,
      });

      return response.data;
    } catch (error: any) {
    
      if (error.response?.data && error.response?.data.code && error.response?.data.message) {
        throw new HttpException(
          error.response.data, 
          error.response.status,
        );
      }

      throw new HttpException(
        { code: 'QT_NOT_AVAILABLE', message: 'QT Platform is not reachable' },
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
  

  async fetchNextPage(href: string): Promise<any> {
  try {
    const tokenData = await this.authService.getAccessToken();
    const url = `${this.baseUrl}${href}`;

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        'Time-Zone': 'UTC',
        'Accept-Language': 'en-US',
        Accept: 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    if (error.response?.data && error.response?.data.code && error.response?.data.message) {
      throw new HttpException(error.response.data, error.response.status);
    }

    throw new HttpException(
      { code: 'QT_NOT_AVAILABLE', message: 'QT Platform is not reachable' },
      HttpStatus.SERVICE_UNAVAILABLE,
    );
  }
  }

}
