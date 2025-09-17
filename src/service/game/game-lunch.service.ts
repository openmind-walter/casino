import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosError } from 'axios';
import { AuthService } from 'src/shared/service/auth.service';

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
  gender?: string;
  birthDate?: string;
}

export interface LaunchGameResponse {
  launchUrl: string;
}

@Injectable()
export class GameLaunchService {
  private readonly launchBaseUrl: string;
  private readonly appServerUrl: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly authService: AuthService,
  ) {
    const launchBaseUrl =
      this.configService.getOrThrow<string>('QT_PLATFORM_BASE_URL');
    this.appServerUrl = this.configService.getOrThrow('API_SERVER_URL');
    this.launchBaseUrl = launchBaseUrl;
  }

  async launchGame(
    gameId: string,
    payload: LaunchGameRequest,
  ): Promise<LaunchGameResponse> {
    try {

      const sessionUrl = `${this.appServerUrl}/v1/api/casino/user_session/create`;
      const sessionPayload = {
        USER_ID: payload.playerId,
        EXPIRED_AT: Date.now() + 6 * 60 * 60 * 1000,
      };
      const sessionResponse = await axios.post<any>(
        sessionUrl,
        sessionPayload,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
      const tokenData = await this.authService.getAccessToken();
      payload.walletSessionId = payload.walletSessionId || '7625187';
      const requestPayload: Record<string, any> = {
        playerId: payload.playerId,
        displayName: payload.displayName,
        currency: payload.currency,
        country: payload.country,
        lang: payload.lang,
        mode: payload.mode,
        device: payload.device,
        returnUrl: payload.returnUrl,
        walletSessionId: sessionResponse.data.result[0].PLAYER_SESSION_ID
      };

      if (payload.gender) requestPayload.gender = payload.gender;
      if (payload.birthDate) requestPayload.birthDate = payload.birthDate;

      console.log('this is the payload ' + JSON.stringify(requestPayload));

      const launchUrl = `${this.launchBaseUrl}/v1/games/${gameId}/launch-url`;
      const response = await axios.post<LaunchGameResponse>(
        launchUrl,
        requestPayload,
        {
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
            'Content-Type': 'application/json',
          },
        },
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
        'QT Platform launch failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
