import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        data: {
            accessToken: string;
            refreshToken: string;
            user: any;
        };
        message: string;
    }>;
    login(dto: LoginDto): Promise<{
        data: {
            accessToken: string;
            refreshToken: string;
            user: any;
        };
        message: string;
    }>;
    refresh(user: any): Promise<{
        data: {
            accessToken: string;
            refreshToken: string;
        };
        message: string;
    }>;
    me(user: any): Promise<{
        data: any;
        message: string;
    }>;
}
