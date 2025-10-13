import { HttpService } from '@nestjs/axios';
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { Console } from 'console';
import { TransactionResponse } from 'src/shared/dto/transaction-history.dto';
import { TransactionRequestDto } from 'src/shared/dto/transaction-request.dto';
import {
  SessionDataRequest,
  VerifySessionService,
} from 'src/shared/service/verify-session.service';

@Injectable()
export class WalletService {
  private readonly validPassKey: string;
  private readonly apiServerUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly verifySessionService: VerifySessionService,
  ) {
    this.validPassKey = this.configService.getOrThrow<string>('QT_PASSKEY');
    this.apiServerUrl = this.configService.getOrThrow<string>('API_SERVER_URL');
  }

  async updateTransactionHistory(
    walletSession: string,
    passKey: string,
    payload: TransactionRequestDto,
  ) {
    try {
      
      if (passKey !== this.validPassKey) {
        throw new HttpException(
          {
            code: 'LOGIN_FAILED',
            message: 'The given pass-key is incorrect.',
          },
          HttpStatus.UNAUTHORIZED,
        );
      }

      const sessionRequest: SessionDataRequest = {
        USER_ID: payload.playerId,
        SESSION_ID: walletSession,
      };

      const sessionData = await this.verifySessionService.verifySession(
        sessionRequest,
      );
      if (!sessionData.IS_SESSION_EXIST) {
        throw new HttpException(
          {
            code: 'LOGIN_FAILED',
            message:'invalid session ID.',
          },
          HttpStatus.UNAUTHORIZED,
        );
      }

      const body = {
        TXN_TYPE: payload.txnType,
        PROVIDER_TXN_ID: payload.txnId,
        PROVIDER: "CASINO",
        USER_ID: payload.playerId,
        REFERENCE_ID: payload.roundId,
        AMOUNT: payload.amount,
        CURRENCY: payload.currency,
        STATUS: payload.completed?"SUCCESS":"NOT SUCCESS",
        WALLET_SESSION_ID: walletSession,
        METADATA: payload,
        WALLET_TYPE: "CASINO"
      };

      const res = await axios.post(
        `${this.apiServerUrl}/v1/api/casino/update_transaction`,
        body,
        {
          headers: { 'Content-Type': 'application/json' },
        },
      );

      console.log("deposit withdrawal payload"+JSON.stringify(body))
      console.log("deposit withdrawal"+JSON.stringify(res.data))
      if (res.data?.status == 'error') {
      
        throw new HttpException(
          {
            code: 'REQUEST_DECLINED',
            message: 'request could not be processed.',
          },
          HttpStatus.BAD_REQUEST,
        );
      }
      if (res.data?.result?.length) {
        const response: TransactionResponse={
          balance:res.data.result[0].CURRENT_BALANCE,
          referenceId: "TXN-"+res.data.result[0].OUT_TXN_ID
        }
         return response;
      }

      return res.data;
    } catch (err: any) {
    if (err instanceof HttpException) {
      const errorResponse = err.getResponse() as any;
      const status = err.getStatus();

      throw new HttpException(
        {
          code: errorResponse['code'] || 'REQUEST_DECLINED',
          message: errorResponse['message'] || 'request could not be processed.',
        },
        status,
      );
    }

    // Otherwise, it's likely an Axios or unexpected error
    const backendData = err.response?.data || {};
    const safeStatus =
      err.response?.status ||
      err.status ||
      HttpStatus.BAD_REQUEST;

    throw new HttpException(
      {
        code: backendData.code || err.code || 'REQUEST_DECLINED',
        message:
          backendData.result[0] ||
          err.message ||
          'request could not be processed.',
      },
      safeStatus,
    );
  }

  }
}
