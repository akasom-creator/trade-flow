import { Controller, Get, Patch, Post, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get('profile')
    async getProfile(@GetUser('id') userId: string) {
        return this.usersService.findOne(userId);
    }

    @Patch('profile')
    async updateProfile(@GetUser('id') userId: string, @Body() data: any) {
        return this.usersService.updateProfile(userId, data);
    }

    @Get('rankings')
    async getRankings() {
        return this.usersService.getRankings();
    }

    @Get('stats')
    async getStats(@GetUser('id') userId: string) {
        return this.usersService.getStats(userId);
    }

    @Post('kyc-submit')
    async submitKYC(@GetUser('id') userId: string, @Body() data: any) {
        return this.usersService.submitKYC(userId, data);
    }
}
