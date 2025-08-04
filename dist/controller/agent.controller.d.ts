import { AgentService } from 'src/service/agent.service';
import { RegisterAgentRequest, UpdateAgentStatusRequest } from 'src/shared/interface/568win.interface';
export declare class AgentController {
    private readonly agentService;
    constructor(agentService: AgentService);
    registerAgent(body: RegisterAgentRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
    updateStatus(body: UpdateAgentStatusRequest): Promise<import("axios").AxiosResponse<unknown, any> | undefined>;
}
