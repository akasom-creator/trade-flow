import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';

@Injectable()
export class AdminGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        if (!user) {
            throw new ForbiddenException('Access denied: No user found');
        }

        // Check if user is admin (via isAdmin flag in JWT or role)
        if (!user.isAdmin && user.role !== 'ADMIN') {
            throw new ForbiddenException('Access denied: Admin access required');
        }

        return true;
    }
}
