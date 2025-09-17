import {
  Controller,
  Get,
  Headers,
  Param,
  Query,
} from '@nestjs/common';
import { PlayGameService } from 'src/service/game/play-game.service';


@Controller('games')
export class PlayGameController {
  constructor(private readonly playGameService: PlayGameService) {}

  @Get('/:playerId/lunch')
  verifySession(
    @Param('playerId') playerId: string,
    @Query('gameId') gameId: string,
    @Headers('wallet-session') walletSession: string,
    @Headers('pass-key') passKey: string,
  ) {
    return this.playGameService.playGame(
      playerId,
      gameId,
      walletSession,
      passKey,
    );
  }
}
