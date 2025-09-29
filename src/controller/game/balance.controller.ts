import { Controller, Get, Query, Headers, BadRequestException } from '@nestjs/common';
import { GamesService } from 'src/service/game/game.service';
import { BalanceService } from 'src/shared/service/balance.service';

@Controller('/v1/api/casino/')
export class BalanceController {
  constructor(private readonly balanceService: BalanceService) {}

  @Get("balance")
  async getBalance(
   @Query('userId') user_id: string,
  ) {
    return this.balanceService.getPlayerBalance( user_id);
  }
}
