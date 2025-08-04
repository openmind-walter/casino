"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
let PlayerService = class PlayerService {
    http;
    baseUrl = 'https://your-base-url.com';
    constructor(http) {
        this.http = http;
    }
    post(path, data) {
        return this.http.post(`${this.baseUrl}${path}`, data, {
            headers: { 'Content-Type': 'application/json' },
        }).toPromise();
    }
    registerPlayer(data) {
        return this.post('/web-root/restricted/player/register-player.aspx', data);
    }
    deposit(data) {
        return this.post('/web-root/restricted/player/deposit.aspx', data);
    }
    withdraw(data) {
        return this.post('/web-root/restricted/player/withdraw.aspx', data);
    }
    checkTransaction(data) {
        return this.post('/web-root/restricted/player/check-transaction-status.aspx', data);
    }
    getBalance(data) {
        return this.post('/web-root/restricted/player/get-player-balance.aspx', data);
    }
    logout(data) {
        return this.post('/web-root/restricted/player/logout.aspx', data);
    }
    updateStatus(data) {
        return this.post('/web-root/restricted/player/update-player-status.aspx', data);
    }
    searchLeague(data) {
        return this.post('/web-root/restricted/league/get-league.aspx', data);
    }
    getCustomerReport(data) {
        return this.post('/web-root/restricted/report/get-customer-report-by-win-lost-date.aspx', data);
    }
    getBetList(data) {
        return this.post('/web-root/restricted/report/get-bet-list-by-transaction-date.aspx', data);
    }
    getGameList(data) {
        return this.post('/web-root/restricted/information/get-game-list.aspx', data);
    }
};
exports.PlayerService = PlayerService;
exports.PlayerService = PlayerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], PlayerService);
//# sourceMappingURL=player.service.js.map