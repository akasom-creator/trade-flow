import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserTier } from '@prisma/client';

// Tier hierarchy: PREMIUM > BASIC > FREE
const TIER_HIERARCHY: Record<UserTier, number> = {
    FREE: 0,
    BASIC: 1,
    PREMIUM: 2,
};

@Injectable()
export class TierGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredTiers = this.reflector.getAllAndOverride<UserTier[]>('tiers', [
            context.getHandler(),
            context.getClass(),
        ]);

        if (!requiredTiers || requiredTiers.length === 0) {
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const user = request.user;

        if (!user) {
            throw new ForbiddenException('Access denied: No user found');
        }

        // Admin bypasses tier restrictions
        if (user.isAdmin || user.role === 'ADMIN') {
            return true;
        }

        // Get the minimum required tier level
        const minRequiredLevel = Math.min(...requiredTiers.map(t => TIER_HIERARCHY[t]));
        const userTierLevel = TIER_HIERARCHY[user.tier as UserTier] || 0;

        if (userTierLevel < minRequiredLevel) {
            const requiredTierName = requiredTiers.find(t => TIER_HIERARCHY[t] === minRequiredLevel);
            throw new ForbiddenException(
                `Access denied: This feature requires ${requiredTierName} tier or higher. ` +
                `Your current tier is ${user.tier}. Please upgrade to access this feature.`
            );
        }

        return true;
    }
}
