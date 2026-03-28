import { Produto } from "../entities/Produto";

export interface ProdutoRepository {
    listarProdutos: () => Produto[];
    resgatarProduto: (id: number) => Produto;
    adicionarProduto: (produto: Produto) => Produto;
    editarProduto: (id: number, produto: Produto) => Produto;
    excluirProduto: (id) => void;
}