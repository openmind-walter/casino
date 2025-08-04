import { AuthService } from 'src/service/auth.service';
import { PlayerLoginRequest } from 'src/shared/interface/568win.interface';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(body: PlayerLoginRequest): Promise<import("axios").AxiosResponse<any, PlayerLoginRequest> | undefined>;
}
