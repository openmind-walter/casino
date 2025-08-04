// src/thirdparty/controllers/auth.controller.ts

import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from 'src/service/auth.service';
import { PlayerLoginRequest } from 'src/shared/interface/568win.interface';

@Controller('win568/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() body: PlayerLoginRequest) {
    return this.authService.login(body);
  }
}
