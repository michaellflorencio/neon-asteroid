import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { Categoria } from './entities/categoria.entity';

@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private readonly categoriaRepository: Repository<Categoria>,
    ) { }

    create(createCategoriaDto: CreateCategoriaDto) {
        return this.categoriaRepository.save(createCategoriaDto);
    }

    findAll() {
        return this.categoriaRepository.find({
            relations: {
                produtos: true
            }
        });
    }

    async findOne(id: number) {
        const categoria = await this.categoriaRepository.findOne({
            where: { id },
            relations: { produtos: true }
        });

        if (!categoria) {
            throw new NotFoundException('Categoria not found');
        }

        return categoria;
    }

    async findByType(type: string) {
        return this.categoriaRepository.find({
            where: {
                type: ILike(`%${type}%`)
            },
            relations: { produtos: true }
        })
    }

    async update(id: number, updateCategoriaDto: UpdateCategoriaDto) {
        const categoria = await this.findOne(id);

        return this.categoriaRepository.save({
            ...categoria,
            ...updateCategoriaDto
        });
    }

    async remove(id: number) {
        const categoria = await this.findOne(id);
        return this.categoriaRepository.remove(categoria);
    }
}
