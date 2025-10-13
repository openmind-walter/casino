import { HttpService } from '@nestjs/axios';
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BalanceService } from 'src/shared/service/balance.service';
import { VerifySessionService } from 'src/shared/service/verify-session.service';

export interface SessionDataRequest {
  USER_ID: string;
  SESSION_ID: string;
}

@Injectable()
export class PlayGameService {
  private readonly validPassKey: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly verifySessionService: VerifySessionService,
    private readonly balanceService: BalanceService
  ) {
    this.validPassKey = this.configService.getOrThrow<string>('QT_PASSKEY');
  }

  async playGame(
    playerId: string,
    passKey: string,
    gameId?: string,
    walletSession?: string
   
  ) {
    console.log("this is verify session"+walletSession)
     console.log("this is passkey"+passKey)
    if (passKey != this.validPassKey) {

      throw new HttpException(
        {
          code: 'LOGIN_FAILED',
          message: 'The given pass-key is incorrect.',
        },
        HttpStatus.UNAUTHORIZED,
      );
    }

  
    if(walletSession!=null){
      const sessionRequest: SessionDataRequest = {
      USER_ID: playerId,
      SESSION_ID: walletSession,
      };
      const sessionData = await this.verifySessionService.verifySession(sessionRequest);
        if (!sessionData.IS_SESSION_EXIST) {
          throw new HttpException(
            {
              code: 'INVALID_TOKEN',
              message:
                'Missing or invalid player (wallet) session token.',
            },
            HttpStatus.BAD_REQUEST,
          );
        }
    }
  
    
    const balanceResponse= await this.balanceService.getPlayerBalance(playerId)
    console.log(
      `Session verification successful for player: ${playerId}, game: ${gameId}`,
    );

    return balanceResponse;
  }
}
