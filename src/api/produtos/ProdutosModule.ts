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
    AdicionarProduto, 
    EditarProduto, 
    ListarProdutos, 
    ResgatarProduto, 
    ExcluirProduto, 
    {
      provide: ProdutoRepository,
      useClass: ProdutoRepositoryImpl,
    }
  ],
})
export class ProdutosModule {}
