import { Controller, Post, Body, Get, UseGuards, Req, HttpCode, HttpStatus, Ip } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, AdminLoginDto, RefreshTokenDto } from './dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { Public } from '../common/decorators/public.decorator';
import * as express from 'express';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Public()
    @Post('register')
    async register(@Body() dto: RegisterDto) {
        const tokens = await this.authService.register(dto);
        return {
            message: 'Registration successful',
            ...tokens,
        };
    }

    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() dto: LoginDto) {
        const tokens = await this.authService.login(dto);
        return {
            message: 'Login successful',
            ...tokens,
        };
    }

    @Public()
    @Post('admin/login')
    @HttpCode(HttpStatus.OK)
    async adminLogin(@Body() dto: AdminLoginDto, @Ip() ip: string) {
        const tokens = await this.authService.adminLogin(dto, ip);
        return {
            message: 'Admin login successful',
            ...tokens,
        };
    }

    @Post('logout')
    @UseGuards(JwtAuthGuard)
    @HttpCode(HttpStatus.OK)
    async logout(@GetUser('id') userId: string) {
        await this.authService.logout(userId);
        return { message: 'Logout successful' };
    }

    @Public()
    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    async refreshTokens(@Body() dto: RefreshTokenDto) {
        // Find user by matching refresh token in DB
        // Alternatively, decode token to get User ID
        // For simplicity and security, we'll let AuthService handle it via decoding if possible
        // or we can pass the token itself.
        const tokens = await this.authService.refreshTokensByUserToken(dto.refreshToken);
        return {
            message: 'Tokens refreshed',
            ...tokens,
        };
    }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    async getCurrentUser(@GetUser('id') userId: string) {
        return this.authService.getCurrentUser(userId);
    }
}
