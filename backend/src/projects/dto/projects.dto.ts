import { IsString, IsEnum, IsOptional, IsInt, Min, IsDateString, IsNumber } from 'class-validator';
import { ExportMethod, ProjectStatus, MilestoneStatus } from '@prisma/client';

export class CreateProjectDto {
    @IsString()
    productId: string;

    @IsString()
    destinationId: string;

    @IsEnum(ExportMethod)
    exportMethod: ExportMethod;

    @IsOptional()
    @IsString()
    quantity?: string;

    @IsOptional()
    @IsString()
    quantityUnit?: string;

    @IsOptional()
    @IsDateString()
    targetShipDate?: string;
}

export class UpdateMilestoneDto {
    @IsEnum(MilestoneStatus)
    status: MilestoneStatus;

    @IsOptional()
    @IsString()
    notes?: string;
}

export class CreateTaskDto {
    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    priority?: string;

    @IsOptional()
    @IsDateString()
    dueDate?: string;
}
