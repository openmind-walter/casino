"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
let AgentService = class AgentService {
    http;
    baseUrl = 'https://your-base-url.com';
    constructor(http) {
        this.http = http;
    }
    post(path, data) {
        return this.http.post(`${this.baseUrl}${path}`, data, {
            headers: { 'Content-Type': 'application/json' },
        }).toPromise();
    }
    registerAgent(data) {
        return this.post('/web-root/restricted/agent/register-agent.aspx', data);
    }
    updateStatus(data) {
        return this.post('/web-root/restricted/agent/update-agent-status.aspx', data);
    }
};
exports.AgentService = AgentService;
exports.AgentService = AgentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], AgentService);
//# sourceMappingURL=agent.service.js.map