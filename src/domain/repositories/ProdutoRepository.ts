import { Produto } from "../entities/Produto";
import { UpdateProdutoDto } from "../entities/UpdateProdutoDto";

export abstract class ProdutoRepository {
    listarProdutos: () => Produto[];
    resgatarProduto: (id: number) => Produto;
    adicionarProduto: (produto: Produto) => Produto;
    editarProduto: (id: number, produto: UpdateProdutoDto) => Produto;
    excluirProduto: (id) => void;
}