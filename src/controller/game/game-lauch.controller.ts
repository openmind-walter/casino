import {
  Controller,
  Post,
  Param,
  Body,
  BadRequestException,
} from '@nestjs/common';
import { GameLaunchService } from 'src/service/game/game-lunch.service';
import { LaunchGameResponse } from 'src/service/game/game-lunch.service';
import { LaunchGameDto } from 'src/shared/dto/game-launch.dto';

@Controller('games')
export class GameLaunchController {
  constructor(private readonly gameLaunchService: GameLaunchService) {}

  @Post(':gameId/launch')
  async launchGame(
    @Param('gameId') gameId: string,
    @Body() payload: LaunchGameDto,
  ): Promise<LaunchGameResponse> {
    
    if (!gameId) {
      throw new BadRequestException({
        code: 'INVALID_GAME_ID',
        message: 'Game ID is required in the URL parameter',
      });
    }

    return this.gameLaunchService.launchGame(gameId, payload);
  }
}
