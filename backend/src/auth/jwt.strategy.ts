import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { JwtPayload } from './auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        private configService: ConfigService,
        private prisma: PrismaService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_SECRET') || 'tradeflow_default_secret_key_change_me',
        });
    }

    async validate(payload: JwtPayload) {
        const user = await this.prisma.user.findUnique({
            where: { id: payload.sub },
            select: {
                id: true,
                email: true,
                role: true,
                tier: true,
                status: true,
                tierExpiresAt: true,
            },
        });

        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        if (user.status === 'SUSPENDED') {
            throw new UnauthorizedException('Account suspended');
        }

        // Check tier expiration
        let effectiveTier = user.tier;
        if (user.tierExpiresAt && user.tierExpiresAt < new Date()) {
            // Tier has expired, treat as FREE
            effectiveTier = 'FREE';
        }

        return {
            id: user.id,
            email: user.email,
            role: user.role,
            tier: effectiveTier,
            isAdmin: payload.isAdmin,
        };
    }
}
