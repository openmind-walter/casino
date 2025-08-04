// src/thirdparty/controllers/agent.controller.ts

import { Controller, Post, Body } from '@nestjs/common';
import { AgentService } from 'src/service/agent.service';
import { RegisterAgentRequest, UpdateAgentStatusRequest } from 'src/shared/interface/568win.interface';

@Controller('win568/agent')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Post('register')
  registerAgent(@Body() body: RegisterAgentRequest) {
    return this.agentService.registerAgent(body);
  }

  @Post('update-status')
  updateStatus(@Body() body: UpdateAgentStatusRequest) {
    return this.agentService.updateStatus(body);
  }
}
