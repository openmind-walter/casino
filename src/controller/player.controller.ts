// src/thirdparty/controllers/player.controller.ts

import { Controller, Post, Body } from '@nestjs/common';
import { PlayerService } from 'src/service/player.service';
import { RegisterPlayerRequest, DepositRequest, WithdrawRequest, CheckTxnStatusRequest, GetBalanceRequest, LogoutRequest, UpdatePlayerStatusRequest, LeagueSearchRequest, CustomerReportRequest, BetListRequest, GameListRequest } from 'src/shared/interface/568win.interface';


@Controller('win568/player')
export class PlayerController {
  constructor(private readonly playerService: PlayerService) {}

  @Post('register')
  register(@Body() body: RegisterPlayerRequest) {
    return this.playerService.registerPlayer(body);
  }

  @Post('deposit')
  deposit(@Body() body: DepositRequest) {
    return this.playerService.deposit(body);
  }

  @Post('withdraw')
  withdraw(@Body() body: WithdrawRequest) {
    return this.playerService.withdraw(body);
  }

  @Post('check-transaction')
  checkTransaction(@Body() body: CheckTxnStatusRequest) {
    return this.playerService.checkTransaction(body);
  }

  @Post('balance')
  balance(@Body() body: GetBalanceRequest) {
    return this.playerService.getBalance(body);
  }

  @Post('logout')
  logout(@Body() body: LogoutRequest) {
    return this.playerService.logout(body);
  }

  @Post('update-status')
  updateStatus(@Body() body: UpdatePlayerStatusRequest) {
    return this.playerService.updateStatus(body);
  }

  @Post('league/search')
  searchLeague(@Body() body: LeagueSearchRequest) {
    return this.playerService.searchLeague(body);
  }

  @Post('report/customer')
  customerReport(@Body() body: CustomerReportRequest) {
    return this.playerService.getCustomerReport(body);
  }

  @Post('report/bets')
  betList(@Body() body: BetListRequest) {
    return this.playerService.getBetList(body);
  }

  @Post('games')
  gameList(@Body() body: GameListRequest) {
    return this.playerService.getGameList(body);
  }
}
