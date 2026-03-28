import { UpdateProdutoDto } from "src/domain/entities/UpdateProdutoDto";
import { Produto } from "../domain/entities/Produto";
import { ProdutoRepository } from "../domain/repositories/ProdutoRepository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class EditarProduto {
	constructor(private produtoRepository: ProdutoRepository) {}

	executar(id: number, updateProdutoDto: UpdateProdutoDto): Produto {
        const produtoMapeado = new UpdateProdutoDto();
        produtoMapeado.nome = updateProdutoDto.nome;
        produtoMapeado.preco = updateProdutoDto.preco;
        console.log(produtoMapeado);

		return this.produtoRepository.editarProduto(id, produtoMapeado);
	}
}

