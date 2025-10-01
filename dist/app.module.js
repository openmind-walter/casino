"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const verify_session_service_1 = require("./shared/service/verify-session.service");
const balance_service_1 = require("./shared/service/balance.service");
const auth_service_1 = require("./shared/service/auth.service");
const game_service_1 = require("./service/game/game.service");
const play_game_service_1 = require("./service/game/play-game.service");
const transaction_history_service_1 = require("./service/game/transaction-history.service");
const auth_controller_1 = require("./controller/auth/auth.controller");
const game_controller_1 = require("./controller/game/game.controller");
const play_game_controller_1 = require("./controller/game/play-game.controller");
const game_lauch_controller_1 = require("./controller/game/game-lauch.controller");
const game_lunch_service_1 = require("./service/game/game-lunch.service");
const transaction_history_controller_1 = require("./controller/game/transaction-history.controller");
const wallet_controller_1 = require("./controller/wallet/wallet.controller");
const wallet_service_1 = require("./service/wallet/wallet.service");
const rollback_service_1 = require("./service/wallet/rollback.service");
const forward_middleware_1 = require("./middlewares/forward.middleware");
const balance_controller_1 = require("./controller/game/balance.controller");
const promotion_controller_1 = require("./controller/promotion/promotion.controller");
const reward_controller_1 = require("./controller/reward/reward.controller");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(forward_middleware_1.AuthMiddleware).exclude({ path: 'v1/(.*)', method: common_1.RequestMethod.ALL }, { path: 'qt-auth/token', method: common_1.RequestMethod.GET }).forRoutes({ path: '*', method: common_1.RequestMethod.ALL });
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            axios_1.HttpModule],
        controllers: [app_controller_1.AppController, auth_controller_1.AuthController, promotion_controller_1.PromotionController, game_controller_1.GamesController, reward_controller_1.RewardController, play_game_controller_1.PlayGameController, game_lauch_controller_1.GameLaunchController, transaction_history_controller_1.GameTransactionController, wallet_controller_1.WalletController, balance_controller_1.BalanceController],
        providers: [app_service_1.AppService, game_lunch_service_1.GameLaunchService, verify_session_service_1.VerifySessionService, balance_service_1.BalanceService, auth_service_1.AuthService, game_service_1.GamesService, play_game_service_1.PlayGameService, transaction_history_service_1.TransactionHistoryService, wallet_service_1.WalletService, rollback_service_1.TransactionRollbackService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map