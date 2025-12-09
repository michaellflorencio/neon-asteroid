import { IsNotEmpty, IsString, IsNumber } from 'class-validator';
import { Categoria } from '../../categoria/entities/categoria.entity';

export class CreateProdutoDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    description: string;

    @IsNumber()
    @IsNotEmpty()
    price: number;

    @IsNotEmpty()
    categoria: Categoria;
}
