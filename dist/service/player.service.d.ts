import { HttpService } from '@nestjs/axios';
import { RegisterPlayerRequest, DepositRequest, WithdrawRequest, CheckTxnStatusRequest, GetBalanceRequest, LogoutRequest, UpdatePlayerStatusRequest, LeagueSearchRequest, CustomerReportRequest, BetListRequest, GameListRequest } from 'src/shared/interface/568win.interface';
export declare class PlayerService {
    private readonly http;
    private readonly baseUrl;
    constructor(http: HttpService);
    private post;
    registerPlayer(data: RegisterPlayerRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    deposit(data: DepositRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    withdraw(data: WithdrawRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    checkTransaction(data: CheckTxnStatusRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    getBalance(data: GetBalanceRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    logout(data: LogoutRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    updateStatus(data: UpdatePlayerStatusRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    searchLeague(data: LeagueSearchRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    getCustomerReport(data: CustomerReportRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    getBetList(data: BetListRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    getGameList(data: GameListRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
}
