import { IsString, IsEnum, IsNumber, Min, IsOptional } from 'class-validator';
import { PaymentType, PaymentProvider } from '@prisma/client';

export class InitializePaymentDto {
    @IsEnum(PaymentType)
    type: PaymentType;

    @IsNumber()
    @Min(100)
    amount: number;

    @IsOptional()
    @IsString()
    planId?: string;

    @IsEnum(PaymentProvider)
    provider: PaymentProvider;
}

export class VerifyPaymentDto {
    @IsString()
    reference: string;

    @IsEnum(PaymentProvider)
    provider: PaymentProvider;
}
