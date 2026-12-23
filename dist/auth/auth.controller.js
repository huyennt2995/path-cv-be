var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, HttpCode, Post, UnauthorizedException, } from '@nestjs/common';
import { Public, SignInService } from '@nestjs/authentication';
import { SignInDto, SignUpDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';
let AuthController = class AuthController {
    credentialsService;
    signInService;
    constructor(credentialsService, signInService) {
        this.credentialsService = credentialsService;
        this.signInService = signInService;
    }
    async signUp(body) {
        const user = await this.credentialsService.register(body.email, body.password);
        await this.signInService.signIn(user.id, { method: 'password' });
        return user;
    }
    async signIn(body) {
        const user = await this.credentialsService.verify(body.email, body.password);
        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const { session } = await this.signInService.signIn(user.id, {
            method: 'password',
        });
        console.log('session', session);
        return { mfaRequired: session.mfa === 'pending' };
    }
};
__decorate([
    Post('sign-up'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SignUpDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signUp", null);
__decorate([
    Post('sign-in'),
    HttpCode(200),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SignInDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signIn", null);
AuthController = __decorate([
    Public(),
    Controller('auth'),
    __metadata("design:paramtypes", [CredentialsService,
        SignInService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map