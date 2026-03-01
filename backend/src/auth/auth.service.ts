import { Injectable, UnauthorizedException, ConflictException, ForbiddenException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto, LoginDto, AdminLoginDto } from './dto';
import { UserRole, UserTier, UserStatus } from '@prisma/client';

export interface JwtPayload {
    sub: string;
    email: string;
    role: UserRole;
    tier: UserTier;
    isAdmin: boolean;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private configService: ConfigService,
    ) { }

    // ============== USER REGISTRATION ==============
    async register(dto: RegisterDto): Promise<AuthTokens> {
        // Check if email already exists
        const existingUser = await this.prisma.user.findUnique({
            where: { email: dto.email.toLowerCase() },
        });

        if (existingUser) {
            throw new ConflictException('Email already registered');
        }

        // Hash password
        const passwordHash = await bcrypt.hash(dto.password, 12);

        // Create user
        const user = await this.prisma.user.create({
            data: {
                email: dto.email.toLowerCase(),
                passwordHash,
                firstName: dto.firstName,
                lastName: dto.lastName,
                phone: dto.phone,
                businessName: dto.businessName,
                businessType: dto.businessType,
                role: UserRole.USER,
                tier: UserTier.FREE,
                status: UserStatus.ACTIVE,
            },
        });

        // Create reputation score for user
        await this.prisma.reputationScore.create({
            data: { userId: user.id },
        });

        // Generate tokens
        const tokens = await this.generateTokens(user.id, user.email, user.role, user.tier, false);

        // Save refresh token hash
        await this.updateRefreshToken(user.id, tokens.refreshToken);

        return tokens;
    }

    // ============== USER LOGIN ==============
    async login(dto: LoginDto): Promise<AuthTokens> {
        const email = dto.email.trim().toLowerCase();
        const password = dto.password.trim();


        const user = await this.prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Check if account is locked
        if (user.lockedUntil && user.lockedUntil > new Date()) {
            throw new ForbiddenException('Account is temporarily locked. Try again later.');
        }

        // Check if user is admin (admins use separate login)
        if (user.role === UserRole.ADMIN) {
            throw new ForbiddenException('Please use admin login');
        }

        // Check if suspended
        if (user.status === UserStatus.SUSPENDED) {
            throw new ForbiddenException('Account is suspended');
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if (!isPasswordValid) {
            // Increment failed attempts
            const failedAttempts = user.failedLoginAttempts + 1;
            const updates: any = { failedLoginAttempts: failedAttempts };

            // Lock account after 5 failed attempts for 30 minutes
            if (failedAttempts >= 5) {
                updates.lockedUntil = new Date(Date.now() + 30 * 60 * 1000);
            }

            await this.prisma.user.update({
                where: { id: user.id },
                data: updates,
            });

            throw new UnauthorizedException('Invalid credentials');
        }


        // Reset failed attempts and update last login
        await this.prisma.user.update({
            where: { id: user.id },
            data: {
                failedLoginAttempts: 0,
                lockedUntil: null,
                lastLoginAt: new Date(),
            },
        });

        // Generate tokens
        const tokens = await this.generateTokens(user.id, user.email, user.role, user.tier, false);
        await this.updateRefreshToken(user.id, tokens.refreshToken);

        return tokens;
    }

    // ============== ADMIN LOGIN (SEPARATE) ==============
    async adminLogin(dto: AdminLoginDto, ipAddress?: string): Promise<AuthTokens> {
        const adminEmail = this.configService.get<string>('ADMIN_EMAIL');
        const adminPasswordHash = this.configService.get<string>('ADMIN_PASSWORD_HASH');
        const allowedIPs = this.configService.get<string>('ADMIN_ALLOWED_IPS');

        console.log('DEBUG: ADMIN_EMAIL from config:', adminEmail);
        console.log('DEBUG: ADMIN_EMAIL from process.env:', process.env.ADMIN_EMAIL);

        const inputEmail = dto.email.trim().toLowerCase();

        // Check IP whitelist if configured
        if (allowedIPs && allowedIPs.length > 0 && ipAddress) {
            const ipList = allowedIPs.split(',').map(ip => ip.trim());
            if (!ipList.includes(ipAddress)) {
                await this.prisma.auditLog.create({
                    data: {
                        action: 'ADMIN_LOGIN_BLOCKED_IP',
                        entityType: 'Auth',
                        ipAddress,
                        newValue: JSON.stringify({ email: inputEmail }),
                    },
                });
                throw new ForbiddenException('Access denied');
            }
        }

        // Verify admin credentials against environment variables
        if (inputEmail !== adminEmail?.toLowerCase()) {
            console.warn(`Admin login failed: Email mismatch. Expected ${adminEmail}, got ${inputEmail}`);
            throw new UnauthorizedException('Invalid admin credentials');
        }

        // Verify password against stored hash
        const isPasswordValid = await bcrypt.compare(dto.password, adminPasswordHash || '');

        if (!isPasswordValid) {
            console.warn(`Admin login failed: Password mismatch for ${inputEmail}`);
            await this.prisma.auditLog.create({
                data: {
                    action: 'ADMIN_LOGIN_FAILED',
                    entityType: 'Auth',
                    ipAddress,
                    newValue: JSON.stringify({ email: inputEmail }),
                },
            });
            throw new UnauthorizedException('Invalid admin credentials');
        }

        // Find or create admin user in database
        let adminUser = await this.prisma.user.findUnique({
            where: { email: adminEmail.toLowerCase() },
        });

        if (!adminUser) {
            // Create admin user record
            adminUser = await this.prisma.user.create({
                data: {
                    email: adminEmail.toLowerCase(),
                    passwordHash: adminPasswordHash || '',
                    firstName: 'Admin',
                    lastName: 'TradeFlow',
                    role: UserRole.ADMIN,
                    tier: UserTier.PREMIUM,
                    status: UserStatus.ACTIVE,
                    emailVerified: true,
                },
            });
        }

        // Update last login
        await this.prisma.user.update({
            where: { id: adminUser.id },
            data: { lastLoginAt: new Date() },
        });

        // Log successful login
        await this.prisma.auditLog.create({
            data: {
                userId: adminUser.id,
                action: 'ADMIN_LOGIN_SUCCESS',
                entityType: 'Auth',
                ipAddress,
            },
        });

        // Generate tokens with isAdmin flag
        const tokens = await this.generateTokens(
            adminUser.id,
            adminUser.email,
            UserRole.ADMIN,
            UserTier.PREMIUM,
            true // isAdmin
        );

        await this.updateRefreshToken(adminUser.id, tokens.refreshToken);

        return tokens;
    }

    // ============== LOGOUT ==============
    async logout(userId: string): Promise<void> {
        await this.prisma.user.update({
            where: { id: userId },
            data: { refreshToken: null },
        });
    }

    // ============== REFRESH TOKEN ==============
    async refreshTokens(userId: string, refreshToken: string): Promise<AuthTokens> {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user || !user.refreshToken) {
            throw new UnauthorizedException('Access denied');
        }

        // Verify refresh token
        const isTokenValid = await bcrypt.compare(refreshToken, user.refreshToken);

        if (!isTokenValid) {
            throw new UnauthorizedException('Access denied');
        }

        // Check if user is still active
        if (user.status === UserStatus.SUSPENDED) {
            throw new ForbiddenException('Account is suspended');
        }

        // Generate new tokens
        const isAdmin = user.role === UserRole.ADMIN;
        const tokens = await this.generateTokens(user.id, user.email, user.role, user.tier, isAdmin);
        await this.updateRefreshToken(user.id, tokens.refreshToken);

        return tokens;
    }

    async refreshTokensByUserToken(refreshToken: string): Promise<AuthTokens> {
        try {
            const payload = this.jwtService.verify(refreshToken, {
                secret: this.configService.get<string>('JWT_SECRET') || 'tradeflow_default_secret_key_change_me',
            });
            return this.refreshTokens(payload.sub, refreshToken);
        } catch (e) {
            throw new UnauthorizedException('Invalid refresh token');
        }
    }

    // ============== GET CURRENT USER ==============
    async getCurrentUser(userId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                phone: true,
                businessName: true,
                businessType: true,
                role: true,
                tier: true,
                tierExpiresAt: true,
                status: true,
                kycStatus: true,
                creditLimit: true,
                availableCredit: true,
                emailVerified: true,
                createdAt: true,
            },
        });

        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        return user;
    }

    // ============== HELPER METHODS ==============
    private async generateTokens(
        userId: string,
        email: string,
        role: UserRole,
        tier: UserTier,
        isAdmin: boolean,
    ): Promise<AuthTokens> {
        const payload: JwtPayload = {
            sub: userId,
            email,
            role,
            tier,
            isAdmin,
        };

        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: this.configService.get<string>('JWT_SECRET') || 'tradeflow_default_secret_key_change_me',
                expiresIn: (isAdmin ? '2h' : this.configService.get<string>('JWT_EXPIRES_IN') || '15m') as any,
            }),
            this.jwtService.signAsync(payload, {
                secret: this.configService.get<string>('JWT_SECRET') || 'tradeflow_default_secret_key_change_me',
                expiresIn: (this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN') || '7d') as any,
            }),
        ]);

        return { accessToken, refreshToken };
    }

    private async updateRefreshToken(userId: string, refreshToken: string): Promise<void> {
        const hashedToken = await bcrypt.hash(refreshToken, 10);
        await this.prisma.user.update({
            where: { id: userId },
            data: { refreshToken: hashedToken },
        });
    }
}
