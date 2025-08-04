"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const agent_controller_1 = require("./controller/agent.controller");
const player_controller_1 = require("./controller/player.controller");
const auth_controller_1 = require("./controller/auth.controller");
const agent_service_1 = require("./service/agent.service");
const auth_service_1 = require("./service/auth.service");
const player_service_1 = require("./service/player.service");
const axios_1 = require("@nestjs/axios");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule],
        controllers: [app_controller_1.AppController, agent_controller_1.AgentController, player_controller_1.PlayerController, auth_controller_1.AuthController],
        providers: [app_service_1.AppService, agent_service_1.AgentService, player_service_1.PlayerService, auth_service_1.AuthService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map