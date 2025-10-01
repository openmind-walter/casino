import { Controller, Get } from '@nestjs/common';

@Controller('/v1/')
export class RewardController {

  @Get("rewards")
  getRewards() {
    return { status: 'ok', message: 'Rewards endpoint is working' };
  }
  
}
