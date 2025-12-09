import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCategoriaDto {
    @IsString()
    @IsNotEmpty()
    type: string;

    @IsString()
    description: string;
}
