// src/wallet/wallet.service.ts
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { RollbackRequestDto } from 'src/shared/dto/rollback-transaction-request.dto';
import { TransactionResponse } from 'src/shared/dto/transaction-history.dto';
import { SessionDataRequest } from '../game/play-game.service';
import { VerifySessionService } from 'src/shared/service/verify-session.service';

@Injectable()
export class TransactionRollbackService {
  private readonly apiServerUrl: string;
  private readonly validPassKey: string;
  
    constructor(
      private readonly configService: ConfigService, private readonly verifySessionService: VerifySessionService
    ) {
      this.validPassKey = this.configService.getOrThrow<string>('QT_PASSKEY');
      this.apiServerUrl = this.configService.getOrThrow<string>('API_SERVER_URL');
    }
    async rolbackTransaction(walletSession:string, passKey: string, payload: RollbackRequestDto) {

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
        BET_ID:payload.betId,
        TXN_TYPE: "REFUND",   
        PROVIDER_TXN_ID: payload.txnId,
        USER_ID: payload.playerId,
        REFERENCE_ID: payload.roundId,
        AMOUNT: payload.amount,
        CURRENCY: payload.currency,
        STATUS: payload.completed?"SUCCESS": "NOT SUCCESS",
        WALLET_SESSION_ID: walletSession || null,
        METADATA: payload,
        WALLET_TYPE: "CASINO",
        PROVIDER: "CASINO",
      };

      const transactionResponse = await axios.post(`${this.apiServerUrl}/v1/api/casino/transaction/rollback`, body, {
        headers: { 'Content-Type': 'application/json' },
      });
      console.log("rollback payload"+JSON.stringify(body))
      console.log("rollback response"+JSON.stringify(transactionResponse.data))
    if (transactionResponse.data?.status == 'error') {
      
        throw new HttpException(
          {
            code: 'REQUEST_DECLINED',
            message: 'Transaction failed.',
          },
          HttpStatus.BAD_REQUEST,
        );
    }
    else if (transactionResponse.data?.result?.length) {
        const result = transactionResponse.data.result[0];

        const response: TransactionResponse = {
          balance: result.CURRENT_BALANCE,
          ...(result.OUT_TXN_ID !== 0 && { referenceId: result.OUT_TXN_ID })
        };

        return response;
      }

    
    }catch (err: any) {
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
