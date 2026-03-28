import { CreateProdutoDto } from "src/domain/entities/CreateProdutoDto";
import { Produto } from "../domain/entities/Produto";
import { ProdutoRepository } from "../domain/repositories/ProdutoRepository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class AdicionarProduto {
	constructor(private produtoRepository: ProdutoRepository) {}

	executar(createProdutoDto: CreateProdutoDto): Produto {
        const produto = new Produto()
        produto.nome = createProdutoDto.nome;
        produto.preco = createProdutoDto.preco;

		return this.produtoRepository.adicionarProduto(produto);
	}
}

