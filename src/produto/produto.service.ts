import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
import { Produto } from './entities/produto.entity';
import { CategoriaService } from '../categoria/categoria.service';

@Injectable()
export class ProdutoService {
    constructor(
        @InjectRepository(Produto)
        private readonly produtoRepository: Repository<Produto>,
        // Optional: inject CategoriaService if we want to validate category existence explicitly before save
        // but TypeORM often throws nicely.
    ) { }

    create(createProdutoDto: CreateProdutoDto) {
        // We trust that createProdutoDto.categoria contains { id: X } or valid entity structure
        return this.produtoRepository.save(createProdutoDto);
    }

    findAll() {
        return this.produtoRepository.find({
            relations: {
                categoria: true
            }
        });
    }

    async findOne(id: number) {
        const produto = await this.produtoRepository.findOne({
            where: { id },
            relations: {
                categoria: true
            }
        });

        if (!produto) {
            throw new NotFoundException('Produto not found');
        }

        return produto;
    }

    async findByName(name: string) {
        return this.produtoRepository.find({
            where: {
                name: ILike(`%${name}%`)
            },
            relations: { categoria: true }
        })
    }

    async update(id: number, updateProdutoDto: UpdateProdutoDto) {
        const produto = await this.findOne(id);
        return this.produtoRepository.save({
            ...produto,
            ...updateProdutoDto
        });
    }

    async remove(id: number) {
        const produto = await this.findOne(id);
        return this.produtoRepository.remove(produto);
    }
}
