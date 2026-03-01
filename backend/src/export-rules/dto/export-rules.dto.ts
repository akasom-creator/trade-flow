import { IsString, IsEnum, IsOptional, IsNumber, Min } from 'class-validator';
import { ExportMethod } from '@prisma/client';

export class GenerateGuideDto {
    @IsString()
    productId: string;

    @IsString()
    destinationId: string;

    @IsEnum(ExportMethod)
    exportMethod: ExportMethod;

    @IsOptional()
    @IsNumber()
    @Min(0)
    quantity?: number;

    @IsOptional()
    @IsString()
    quantityUnit?: string;
}

export class CreateRuleDto {
    @IsString()
    productId: string;

    @IsString()
    @IsOptional()
    destinationId?: string;

    @IsEnum(ExportMethod)
    @IsOptional()
    exportMethod?: ExportMethod;

    @IsNumber()
    minCostNGN: number;

    @IsNumber()
    maxCostNGN: number;

    @IsNumber()
    minDays: number;

    @IsNumber()
    maxDays: number;

    @IsOptional()
    @IsString()
    warnings?: string; // JSON string

    @IsOptional()
    @IsString()
    specialNotes?: string; // JSON string
}
