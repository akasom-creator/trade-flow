import { IsString, IsEnum, IsOptional, IsNumber, Min, IsArray } from 'class-validator';
import { TransactionType, TransactionStatus } from '@prisma/client';

export class SubmitKycDto {
    @IsString()
    bvn: string; // Will be hashed/encrypted

    @IsString()
    cacNumber: string;

    @IsArray()
    @IsString({ each: true })
    documents: string[]; // URLs to uploaded docs
}

export class CreateEscrowDto {
    @IsString()
    projectId: string;

    @IsString()
    counterpartyId: string;

    @IsNumber()
    @Min(0)
    amount: number;

    @IsString()
    description: string;

    @IsOptional()
    @IsString()
    releaseConditions?: string;
}

export class UpdateCreditLimitDto {
    @IsString()
    userId: string;

    @IsNumber()
    @Min(0)
    newLimit: number;
}
