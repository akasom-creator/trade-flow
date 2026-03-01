import { IsString, IsEnum, IsOptional, IsInt, Min, Max, IsBoolean, IsArray } from 'class-validator';
import { ServiceCategory } from '@prisma/client';

export class RegisterProviderDto {
    @IsString()
    businessName: string;

    @IsEnum(ServiceCategory)
    category: ServiceCategory;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    services?: string[];

    @IsOptional()
    @IsString()
    address?: string;

    @IsOptional()
    @IsString()
    city?: string;

    @IsOptional()
    @IsString()
    state?: string;

    @IsOptional()
    @IsString()
    website?: string;

    @IsOptional()
    @IsInt()
    @Min(0)
    yearsInBusiness?: number;
}

export class SearchProviderDto {
    @IsOptional()
    @IsEnum(ServiceCategory)
    category?: ServiceCategory;

    @IsOptional()
    @IsString()
    query?: string;

    @IsOptional()
    @IsString()
    location?: string;

    @IsOptional()
    @IsBoolean()
    verifiedOnly?: boolean;
}

export class ReviewProviderDto {
    @IsInt()
    @Min(1)
    @Max(5)
    rating: number;

    @IsOptional()
    @IsString()
    comment?: string;
}

export class CreateTradeListingDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsString()
    @IsEnum(['SELL', 'BUY', 'EXPORT', 'IMPORT'])
    type: any; // TradeType

    @IsEnum(ServiceCategory)
    category: ServiceCategory;

    @IsOptional()
    @IsInt()
    price?: number;

    @IsOptional()
    @IsString()
    currency?: string;

    @IsOptional()
    @IsString()
    quantity?: string;

    @IsOptional()
    @IsString()
    location?: string;
}

export class SearchTradeListingDto {
    @IsOptional()
    @IsEnum(['SELL', 'BUY', 'EXPORT', 'IMPORT'])
    type?: any;

    @IsOptional()
    @IsEnum(ServiceCategory)
    category?: ServiceCategory;

    @IsOptional()
    @IsString()
    query?: string;

    @IsOptional()
    @IsString()
    location?: string;
}
