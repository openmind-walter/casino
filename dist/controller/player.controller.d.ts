import { PlayerService } from 'src/service/player.service';
import { RegisterPlayerRequest, DepositRequest, WithdrawRequest, CheckTxnStatusRequest, GetBalanceRequest, LogoutRequest, UpdatePlayerStatusRequest, LeagueSearchRequest, CustomerReportRequest, BetListRequest, GameListRequest } from 'src/shared/interface/568win.interface';
export declare class PlayerController {
    private readonly playerService;
    constructor(playerService: PlayerService);
    register(body: RegisterPlayerRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    deposit(body: DepositRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    withdraw(body: WithdrawRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    checkTransaction(body: CheckTxnStatusRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    balance(body: GetBalanceRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    logout(body: LogoutRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    updateStatus(body: UpdatePlayerStatusRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    searchLeague(body: LeagueSearchRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    customerReport(body: CustomerReportRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    betList(body: BetListRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    gameList(body: GameListRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
}
