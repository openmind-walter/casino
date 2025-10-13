import { Controller, Post, Body, Headers, Get } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosResponse } from 'axios';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { TransactionRollbackService } from 'src/service/wallet/rollback.service';
import { RollbackRequestDto } from 'src/shared/dto/rollback-transaction-request.dto';
import { TransactionRequestDto } from 'src/shared/dto/transaction-request.dto';
import { WalletService } from 'src/service/wallet/wallet.service';

@Controller('/v1/')
export class WalletController {
  constructor(
    private readonly walletService: WalletService,
    private readonly rollbackService: TransactionRollbackService,
    private readonly httpService: HttpService,
  ) {}

  @Get('connectivity-check')
  checkConnectivity(): Observable<{ status: string; message?: string }> {
    const url = 'https://dev-casino-cp.sadmincontrol.com';
    return this.httpService.get(url).pipe(
      map((response: AxiosResponse) => ({
        status: 'success',
        message: `Successfully connected to ${url}. Status: ${response.status}`,
      })),
      catchError((error) => {
        return new Observable<{ status: string; message?: string }>((observer) => {
          observer.next({
            status: 'error',
            message: `Failed to connect to ${url}. Error: ${error.message}`,
          });
          observer.complete();
        });
      }),
    );
  }

  @Post("deposit/transactions")
  async deposit(
    @Body() transaction: TransactionRequestDto,
    @Headers('wallet-session') walletSession: string,
    @Headers('pass-key') passKey: string,
  ) {
     console.log("deposit request for user recieved from client")
    if (!walletSession || !passKey) { 
      return {
        code: 'VALIDATION_ERROR',
        message: 'Missing required headers: Wallet-Session or Pass-Key',
      };
    }

    return this.walletService.updateTransactionHistory(
      walletSession,
      passKey,
      transaction,
    );
  }

  @Post("withdraw/transactions")
  async withdraw(
    @Body() transaction: TransactionRequestDto,
    @Headers('wallet-session') walletSession: string,
    @Headers('pass-key') passKey: string,
  ) {
     console.log("withdraw request for user recieved from client")
    if (!walletSession || !passKey) { 
      return {
        code: 'VALIDATION_ERROR',
        message: 'Missing required headers: Wallet-Session or Pass-Key',
      };
    }

    return this.walletService.updateTransactionHistory(
      walletSession,
      passKey,
      transaction,
    );
  }
  @Post('rollback/transactions/rollback')
  async rollbackTransaction(
    @Body() transaction: RollbackRequestDto,
    @Headers('wallet-session') walletSession: string,
    @Headers('pass-key') passKey: string,
  ) {
     console.log("rollback request for user recieved from client")
    if (!passKey) {
      return {
        code: 'VALIDATION_ERROR',
        message: 'Missing required headers: Pass-Key',
      };
    }

    return this.rollbackService.rolbackTransaction(
      walletSession,
      passKey,
      transaction,
    );
  }
}
