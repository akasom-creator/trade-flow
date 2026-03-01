import { SetMetadata } from '@nestjs/common';
import { UserTier } from '@prisma/client';

export const TIERS_KEY = 'tiers';

/**
 * Requires the user to have at least one of the specified tiers.
 * Tier hierarchy: PREMIUM > BASIC > FREE
 * 
 * Example:
 * @RequiresTier(UserTier.BASIC) - Requires BASIC or PREMIUM
 * @RequiresTier(UserTier.PREMIUM) - Requires PREMIUM only
 */
export const RequiresTier = (...tiers: UserTier[]) => SetMetadata(TIERS_KEY, tiers);
