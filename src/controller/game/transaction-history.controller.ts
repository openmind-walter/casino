import { Controller, Get, Query, Headers } from '@nestjs/common';
import { TransactionHistoryService } from 'src/service/game/transaction-history.service';

@Controller('game-transactions')
export class GameTransactionController {
  constructor(
    private readonly transactionHistoryService: TransactionHistoryService,
  ) {}

  @Get()
  async search(
    @Query('playerId') playerId?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('size') size?: number,
    @Headers('Time-Zone') timeZone?: string,
  ) {
    return this.transactionHistoryService.searchTransactions(
      playerId, from, to, size ,timeZone,
    );
  }
}
