import { Controller, Get, Query, Headers, BadRequestException } from '@nestjs/common';
import { GamesService } from 'src/service/game/game.service';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get()
  async getGames(
    @Query() query: Record<string, any>,
  ) {

    return this.gamesService.fetchGames( query);
  }
}
