// src/thirdparty/services/player.service.ts

import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';

import { RegisterPlayerRequest, DepositRequest, WithdrawRequest, CheckTxnStatusRequest, GetBalanceRequest, LogoutRequest, UpdatePlayerStatusRequest, LeagueSearchRequest, CustomerReportRequest, BetListRequest, GameListRequest } from 'src/shared/interface/568win.interface';


@Injectable()
export class PlayerService {
  private readonly baseUrl = 'https://your-base-url.com';

  constructor(private readonly http: HttpService) {}

  private post<T>(path: string, data: any) {
    return this.http.post<T>(`${this.baseUrl}${path}`, data, {
      headers: { 'Content-Type': 'application/json' },
    }).toPromise();
  }

  registerPlayer(data: RegisterPlayerRequest) {
    return this.post('/web-root/restricted/player/register-player.aspx', data);
  }

  deposit(data: DepositRequest) {
    return this.post('/web-root/restricted/player/deposit.aspx', data);
  }

  withdraw(data: WithdrawRequest) {
    return this.post('/web-root/restricted/player/withdraw.aspx', data);
  }

  checkTransaction(data: CheckTxnStatusRequest) {
    return this.post('/web-root/restricted/player/check-transaction-status.aspx', data);
  }

  getBalance(data: GetBalanceRequest) {
    return this.post('/web-root/restricted/player/get-player-balance.aspx', data);
  }

  logout(data: LogoutRequest) {
    return this.post('/web-root/restricted/player/logout.aspx', data);
  }

  updateStatus(data: UpdatePlayerStatusRequest) {
    return this.post('/web-root/restricted/player/update-player-status.aspx', data);
  }

  searchLeague(data: LeagueSearchRequest) {
    return this.post('/web-root/restricted/league/get-league.aspx', data);
  }

  getCustomerReport(data: CustomerReportRequest) {
    return this.post('/web-root/restricted/report/get-customer-report-by-win-lost-date.aspx', data);
  }

  getBetList(data: BetListRequest) {
    return this.post('/web-root/restricted/report/get-bet-list-by-transaction-date.aspx', data);
  }

  getGameList(data: GameListRequest) {
    return this.post('/web-root/restricted/information/get-game-list.aspx', data);
  }
}
