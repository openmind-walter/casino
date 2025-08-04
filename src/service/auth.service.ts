// src/thirdparty/services/auth.service.ts

import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';

import { PlayerLoginRequest } from 'src/shared/interface/568win.interface';

@Injectable()
export class AuthService {
  private readonly baseUrl = 'https://your-base-url.com';

  constructor(private readonly http: HttpService) {}

  login(data: PlayerLoginRequest) {
    return this.http
      .post(`${this.baseUrl}/web-root/restricted/player/v2/login.aspx`, data, {
        headers: { 'Content-Type': 'application/json' },
      })
      .toPromise();
  }
}
