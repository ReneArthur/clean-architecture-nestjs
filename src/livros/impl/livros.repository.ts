import { Injectable, NotFoundException } from '@nestjs/common';
import { Livro } from '../entities/livro.entity';
import { ILivrosRepository } from '../interfaces/ilivros.repository';

@Injectable()
export class LivrosRepository implements ILivrosRepository{
    private idNumero = 1;
    private livros: Livro[] = [];

    create(createLivro: Livro) {
        createLivro.id = this.idNumero
        this.idNumero++;
        this.livros.push(createLivro)

        return createLivro;
    }

    findAll() {
        return this.livros;
    }

    findOne(id: number) {
        const livro = this.livros.find(livro => livro.id === id);
        if(livro) {
            return livro;
        } else {
            throw new NotFoundException();
        }
    }

    update(id: number, updateLivro: Livro) {
        const livroIndex = this.livros.findIndex(livro => livro.id === id);
        if(livroIndex >= 0) {
            return this.livros[livroIndex] = updateLivro;
        } else {
            throw new NotFoundException()
        }
    }

    remove(id: number) {
        const livroIndex = this.livros.findIndex(livro => livro.id === id);
        if(livroIndex >= 0) {
            return this.livros.splice(livroIndex, 1)[0];
        } else {
            throw new NotFoundException()
        }
    }
}
