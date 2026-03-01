import { IsString, IsArray, ValidateNested, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class AnswerDto {
    @IsString()
    questionId: string;

    @IsString()
    answer: string; // The selected option or value
}

export class SubmitReadinessCheckDto {
    @IsString()
    productName: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => AnswerDto)
    answers: AnswerDto[];
}
