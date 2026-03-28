import { Injectable, NotFoundException } from "@nestjs/common";
import { Produto } from "../../domain/entities/Produto";
import { ProdutoRepository } from "../../domain/repositories/ProdutoRepository";
import { UpdateProdutoDto } from "src/domain/entities/UpdateProdutoDto";

@Injectable()
export class ProdutoRepositoryImpl implements ProdutoRepository {
    private idNumero = 1;
    private produtos: Produto[] = [];

    // listarProdutos: () => Produto[];
    // resgatarProduto: (id: number) => Produto;
    // adicionarProduto: (produto: Produto) => Produto;
    // editarProduto: (id: number, produto: Produto) => Produto;
    // excluirProduto: (id: any) => void;

    listarProdutos() {
        return this.produtos;
    }

    resgatarProduto(id: number) {
        const livro = this.produtos.find(livro => livro.id === id);
        if(livro) {
            return livro;
        } else {
            throw new NotFoundException();
        }
    }

    adicionarProduto(produto: Produto) {
        produto.id = this.idNumero
        this.idNumero++;
        this.produtos.push(produto)

        return produto;
    }

    editarProduto(id: number, produto: UpdateProdutoDto) {
        const produtoIndex = this.produtos.findIndex(p => p.id === id);
        if(produtoIndex >= 0) {
            return Object.assign(this.produtos[produtoIndex], produto);
        } else {
            throw new NotFoundException()
        }
    }

    excluirProduto(id: number) {
        const produtoIndex = this.produtos.findIndex(p => p.id === id);
        if(produtoIndex >= 0) {
            return this.produtos.splice(produtoIndex, 1)[0];
        } else {
            throw new NotFoundException()
        }
    }
}