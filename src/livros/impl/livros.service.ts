import { Injectable } from '@nestjs/common';
import { CreateLivroDto } from '../dto/create-livro.dto';
import { UpdateLivroDto } from '../dto/update-livro.dto';
import { Livro } from '../entities/livro.entity';
import { ILivrosService } from '../interfaces/ilivros.service';
import { ILivrosRepository } from '../interfaces/ilivros.repository';

@Injectable()
export class LivrosService implements ILivrosService{
  constructor(private readonly livrosRepository: ILivrosRepository) {}

  create(createLivroDto: CreateLivroDto) {
    const livro = new Livro();
    livro.ISBN = createLivroDto.ISBN;
    livro.autor = createLivroDto.autor;
    livro.editoria = createLivroDto.editoria;
    livro.nome = createLivroDto.nome;

    return this.livrosRepository.create(livro);
  }

  findAll() {
    return this.livrosRepository.findAll();
  }

  findOne(id: number) {
    return this.livrosRepository.findOne(id);
  }

  update(id: number, updateLivroDto: UpdateLivroDto) {
    const livro = new Livro();
    livro.id = id

    if(updateLivroDto.ISBN) livro.ISBN = updateLivroDto.ISBN;
    if(updateLivroDto.autor) livro.autor = updateLivroDto.autor;
    if(updateLivroDto.editoria) livro.editoria = updateLivroDto.editoria;
    if(updateLivroDto.nome) livro.nome = updateLivroDto.nome;

    return this.livrosRepository.update(id, livro);
  }

  remove(id: number) {
    return this.livrosRepository.remove(id);
  }
}
