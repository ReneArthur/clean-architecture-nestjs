import { Injectable } from "@nestjs/common";
import { Produto } from "../domain/entities/Produto";
import { ProdutoRepository } from "../domain/repositories/ProdutoRepository";

@Injectable()
export class ResgatarProduto {
	constructor(private produtoRepository: ProdutoRepository) {}

	executar(id: number): Produto {
		return this.produtoRepository.resgatarProduto(id);
	}
}

