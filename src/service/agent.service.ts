// src/thirdparty/services/agent.service.ts

import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';

import { RegisterAgentRequest, UpdateAgentStatusRequest } from 'src/shared/interface/568win.interface';


@Injectable()
export class AgentService {
  private readonly baseUrl = 'https://your-base-url.com';

  constructor(private readonly http: HttpService) {}

  private post<T>(path: string, data: any) {
    return this.http.post<T>(`${this.baseUrl}${path}`, data, {
      headers: { 'Content-Type': 'application/json' },
    }).toPromise();
  }

  registerAgent(data: RegisterAgentRequest) {
    return this.post('/web-root/restricted/agent/register-agent.aspx', data);
  }

  updateStatus(data: UpdateAgentStatusRequest) {
    return this.post('/web-root/restricted/agent/update-agent-status.aspx', data);
  }
}
