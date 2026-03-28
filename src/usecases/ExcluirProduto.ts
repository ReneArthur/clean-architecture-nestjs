import { Injectable } from "@nestjs/common";
import { ProdutoRepository } from "../domain/repositories/ProdutoRepository";

@Injectable()
export class ExcluirProduto {
	constructor(private produtoRepository: ProdutoRepository) {}

	executar(id: number): void {
		return this.produtoRepository.excluirProduto(id);
	}
}

