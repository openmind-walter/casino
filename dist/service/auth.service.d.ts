import { HttpService } from '@nestjs/axios';
import { PlayerLoginRequest } from 'src/shared/interface/568win.interface';
export declare class AuthService {
    private readonly http;
    private readonly baseUrl;
    constructor(http: HttpService);
    login(data: PlayerLoginRequest): Promise<import("axios").AxiosResponse<any, PlayerLoginRequest> | undefined>;
}
