import { HttpService } from '@nestjs/axios';
import { RegisterAgentRequest, UpdateAgentStatusRequest } from 'src/shared/interface/568win.interface';
export declare class AgentService {
    private readonly http;
    private readonly baseUrl;
    constructor(http: HttpService);
    private post;
    registerAgent(data: RegisterAgentRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    updateStatus(data: UpdateAgentStatusRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
}
