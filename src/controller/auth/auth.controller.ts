// src/auth/auth.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { AuthService } from 'src/shared/service/auth.service';

@Controller('qt-auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('token')
  async getToken( ) {
    return this.authService.getAccessToken();
  }
}
