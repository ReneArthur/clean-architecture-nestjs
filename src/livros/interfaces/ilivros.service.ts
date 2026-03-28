import { CreateLivroDto } from "../dto/create-livro.dto";
import { UpdateLivroDto } from "../dto/update-livro.dto";
import { Livro } from "../entities/livro.entity";

export abstract class ILivrosService {
  create: (createLivroDto: CreateLivroDto) => Livro;

  findAll: () => Livro[];

  findOne: (id: number) => Livro;

  update: (id: number, updateLivroDto: UpdateLivroDto) => Livro;

  remove: (id: number) => Livro;
}