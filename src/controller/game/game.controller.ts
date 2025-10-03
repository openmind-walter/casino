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

  @Get('next')
  async getNextPage(@Query('href') href: string) {
    console.log("this is the next url")
    if (!href) {
      return { error: 'href query param is required, e.g. /v2/games?...' };
    }
    return this.gamesService.fetchNextPage(href);
  }
}
