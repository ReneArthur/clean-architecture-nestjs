import { Injectable } from "@nestjs/common";
import { Produto } from "../domain/entities/Produto";
import { ProdutoRepository } from "../domain/repositories/ProdutoRepository";

@Injectable()
export class ListarProdutos {
	constructor(private produtoRepository: ProdutoRepository) {}

	executar(): Produto[] {
		return this.produtoRepository.listarProdutos();
	}
}

