import { Module } from '@nestjs/common';
import { ProdutosController } from './ProdutoController';
import { AdicionarProduto } from 'src/usecases/AdicionarProduto';
import { EditarProduto } from 'src/usecases/EditarProduto';
import { ListarProdutos } from 'src/usecases/ListarProdutos';
import { ResgatarProduto } from 'src/usecases/ResgatarProduto';
import { ExcluirProduto } from 'src/usecases/ExcluirProduto';
import { ProdutoRepository } from 'src/domain/repositories/ProdutoRepository';
import { ProdutoRepositoryImpl } from 'src/infrastructure/repositories/ProdutoRepositoryImpl';

@Module({
  controllers: [ProdutosController],
  providers: [
    {
      provide: ProdutoRepository,
      useClass: ProdutoRepositoryImpl,
    },
    {
      provide: AdicionarProduto,
      useFactory: (produtoRepository: ProdutoRepository) => {
        return new AdicionarProduto(produtoRepository);
      },
      inject: [ProdutoRepository],
    },
    {
      provide: ListarProdutos,
      useFactory: (produtoRepository: ProdutoRepository) => {
        return new ListarProdutos(produtoRepository);
      },
      inject: [ProdutoRepository],
    },
    {
      provide: EditarProduto,
      useFactory: (produtoRepository: ProdutoRepository) => {
        return new EditarProduto(produtoRepository);
      },
      inject: [ProdutoRepository],
    },
    {
      provide: ResgatarProduto,
      useFactory: (produtoRepository: ProdutoRepository) => {
        return new ResgatarProduto(produtoRepository);
      },
      inject: [ProdutoRepository],
    },
    {
      provide: ExcluirProduto,
      useFactory: (produtoRepository: ProdutoRepository) => {
        return new ExcluirProduto(produtoRepository);
      },
      inject: [ProdutoRepository],
    },
  ],
})
export class ProdutosModule {}
