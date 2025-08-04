import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AgentController } from './controller/agent.controller';
import { PlayerController } from './controller/player.controller';
import { AuthController } from './controller/auth.controller';
import { AgentService } from './service/agent.service';
import { AuthService } from './service/auth.service';
import { PlayerService } from './service/player.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [AppController,AgentController, PlayerController, AuthController],
  providers: [AppService,AgentService, PlayerService, AuthService],
})
export class AppModule {}
