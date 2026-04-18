import { ProdutoRepository } from "../domain/repositories/ProdutoRepository";

export class ExcluirProduto {
	constructor(private produtoRepository: ProdutoRepository) {}

	executar(id: number): void {
		return this.produtoRepository.excluirProduto(id);
	}
}

