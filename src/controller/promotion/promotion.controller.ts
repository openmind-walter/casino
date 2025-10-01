import { Controller, Get } from '@nestjs/common';

@Controller('/v1/')
export class PromotionController {
  @Get("promotionstatus")
  getPromotionStatus() {
    return { status: 'ok', message: 'Promotion status endpoint is working' };
  }
}
