import { SignInService } from '@nestjs/authentication';
import { SignInDto, SignUpDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';
export declare class AuthController {
    private readonly credentialsService;
    private readonly signInService;
    constructor(credentialsService: CredentialsService, signInService: SignInService);
    signUp(body: SignUpDto): Promise<import("../users/user.js").User>;
    signIn(body: SignInDto): Promise<{
        mfaRequired: boolean;
    }>;
}
