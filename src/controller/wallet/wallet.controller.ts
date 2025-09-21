import { Controller, Post, Body, Headers } from '@nestjs/common';
import { TransactionRollbackService } from 'src/service/wallet/rollback.service';
import { WalletService } from 'src/service/wallet/wallet.service';
import { RollbackRequestDto } from 'src/shared/dto/rollback-transaction-request.dto';
import { TransactionRequestDto } from 'src/shared/dto/transaction-request.dto';

@Controller('/v1/')
export class WalletController {
  constructor(
    private readonly walletService: WalletService,
    private readonly rollbackService: TransactionRollbackService,
  ) {}

  @Post("deposit")
  async deposit(
    @Body() transaction: TransactionRequestDto,
    @Headers('wallet-session') walletSession: string,
    @Headers('pass-key') passKey: string,
  ) {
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

  @Post("withdraw")
  async withdraw(
    @Body() transaction: TransactionRequestDto,
    @Headers('wallet-session') walletSession: string,
    @Headers('pass-key') passKey: string,
  ) {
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
  @Post('rollback')
  async rollbackTransaction(
    @Body() transaction: RollbackRequestDto,
    @Headers('wallet-session') walletSession: string,
    @Headers('pass-key') passKey: string,
  ) {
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
