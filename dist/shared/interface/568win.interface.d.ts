export interface DepositRequest {
    Username: string;
    TxnId: string;
    Amount: number;
    CompanyKey: string;
    ServerId: string;
}
export interface WithdrawRequest {
    Username: string;
    txnId: string;
    IsFullAmount: boolean;
    Amount: number;
    CompanyKey: string;
    ServerId: string;
}
export interface CheckTxnStatusRequest {
    TxnId: string;
    CompanyKey: string;
    ServerId: string;
}
export interface GetBalanceRequest {
    Username: string;
    CompanyKey: string;
    ServerId: string;
}
export interface LogoutRequest {
    Username: string;
    CompanyKey: string;
    ServerId: string;
}
export interface LeagueSearchRequest {
    LeagueNameKeyWord: string;
    FromDate: string;
    ToDate: string;
    SportType: number;
    CompanyKey: string;
    ServerId: string;
}
export interface CustomerReportRequest {
    username: string;
    portfolio: string;
    startDate: string;
    endDate: string;
    companyKey: string;
    serverId: string;
}
export interface BetListRequest {
    username: string;
    portfolio: string;
    startDate: string;
    endDate: string;
    language: string;
    companyKey: string;
    serverId: string;
}
export interface RegisterAgentRequest {
    Username: string;
    Password: string;
    Currency: string;
    Min: number;
    Max: number;
    MaxPerMatch: number;
    CasinoTableLimit: number;
    CompanyKey: string;
    ServerId: string;
}
export interface UpdateAgentStatusRequest {
    Username: string;
    Status: string;
    CompanyKey: string;
    ServerId: string;
}
export interface RegisterPlayerRequest {
    Username: string;
    UserGroup: string;
    Agent: string;
    CompanyKey: string;
    ServerId: string;
}
export interface PlayerLoginRequest {
    Lang: string;
    Device: string;
    BetCode: string;
    GameId: number;
    GpId: number;
    Username: string;
    Portfolio: string;
    IsWapSports: boolean;
    CompanyKey: string;
    ServerId: string;
}
export interface UpdatePlayerStatusRequest {
    Username: string;
    Status: string;
    CompanyKey: string;
    ServerId: string;
}
export interface GameListRequest {
    CompanyKey: string;
    ServerId: string;
    GpId: number;
    IsGetAll: boolean;
}
