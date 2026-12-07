import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString} from 'class-validator';

export class CreateCategoryDto {
    @IsString()
    value: string;

    @IsString()
    label: string;

    @IsString()
    tone: string;

    @IsString()
    color: string;

}