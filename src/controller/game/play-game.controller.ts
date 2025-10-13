import {
  Controller,
  Get,
  Headers,
  Param,
  Query,
} from '@nestjs/common';
import { PlayGameService } from 'src/service/game/play-game.service';


@Controller('/v1/')
export class PlayGameController {

  constructor(private readonly playGameService: PlayGameService) {}

  @Get('getbalance/accounts/:playerId/balance')
  getBalance(
    @Param('playerId') playerId: string,
     @Headers('pass-key') passKey: string,
    @Query('gameId') gameId?: string,
    @Headers('wallet-session') walletSession?: string,
   
  ) {
     console.log("balance request for user recieved from client")
    return this.playGameService.playGame(
      playerId,
      passKey,
      gameId,
      walletSession
    );
  }
  @Get('verifysession/accounts/:playerId/session')
  verifySession(
    @Param('playerId') playerId: string,
    @Query('gameId') gameId: string,
    @Headers('wallet-session') walletSession: string,
    @Headers('pass-key') passKey: string,
  ) {
    console.log("session verification request recieved from client")
    return this.playGameService.playGame(
      playerId,
      passKey,
      gameId,
      walletSession,
      
    );
  }
}
