import { Livro } from "../entities/livro.entity";

export abstract class ILivrosRepository {
  create: (createLivro: Livro) => Livro;

  findAll: () => Livro[];

  findOne: (id: number) => Livro;

  update: (id: number, updateLivro: Livro) => Livro;

  remove: (id: number) => Livro;
}