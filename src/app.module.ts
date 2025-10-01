import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import {VerifySessionService } from './shared/service/verify-session.service';
import { BalanceService } from './shared/service/balance.service';
import { AuthService } from './shared/service/auth.service';
import { GamesService } from './service/game/game.service';
import { PlayGameService } from './service/game/play-game.service';
import {TransactionHistoryService } from './service/game/transaction-history.service';
import { AuthController } from './controller/auth/auth.controller';
import { GamesController } from './controller/game/game.controller';
import { PlayGameController } from './controller/game/play-game.controller';
import { GameLaunchController } from './controller/game/game-lauch.controller';
import { GameLaunchService } from './service/game/game-lunch.service';
import { GameTransactionController } from './controller/game/transaction-history.controller';
import { WalletController } from './controller/wallet/wallet.controller';
import { WalletService } from './service/wallet/wallet.service';
import { TransactionRollbackService } from './service/wallet/rollback.service';
import { AuthMiddleware } from './middlewares/forward.middleware';
import { BalanceController } from './controller/game/balance.controller';
import { PromotionController } from './controller/promotion/promotion.controller';
import { RewardController } from './controller/reward/reward.controller';

@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true, // makes config available everywhere without re-import
    }),
    HttpModule],
  controllers: [AppController,AuthController,PromotionController,GamesController,RewardController,PlayGameController,GameLaunchController,GameTransactionController,WalletController,BalanceController],
  providers: [AppService,GameLaunchService, VerifySessionService,BalanceService,AuthService,GamesService,PlayGameService,TransactionHistoryService,WalletService, TransactionRollbackService],
})
export class AppModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(AuthMiddleware).exclude(
      { path: 'v1/(.*)', method: RequestMethod.ALL },
      { path: 'qt-auth/token', method: RequestMethod.GET }
    ).forRoutes({ path: '*', method: RequestMethod.ALL });
	}
}


