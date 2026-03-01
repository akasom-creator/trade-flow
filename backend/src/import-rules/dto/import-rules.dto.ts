import { IsString, IsOptional, IsNumber, Min } from 'class-validator';

export class PredictImportDto {
    @IsString()
    productId: string;

    @IsOptional()
    @IsString()
    originCountryId?: string;

    @IsOptional()
    @IsString()
    portId?: string;

    @IsNumber()
    @Min(0)
    fobValue: number; // Free On Board value in USD/NGN

    @IsOptional()
    @IsString()
    currency?: string; // DEFAULT NGN
}

export class CreateImportRuleDto {
    @IsString()
    productId: string;

    @IsOptional()
    @IsString()
    originCountryId?: string;

    @IsOptional()
    @IsString()
    portId?: string;

    @IsNumber()
    dutyPercentage: number;

    @IsNumber()
    vatPercentage: number;

    @IsOptional()
    @IsString()
    surcharges?: string; // JSON

    @IsNumber()
    avgClearingDays: number;

    @IsOptional()
    @IsString()
    delayFactors?: string; // JSON
}
