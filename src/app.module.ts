import { Module } from '@nestjs/common';
import { ProdutosModule } from './presentation/produtos/ProdutosModule';

@Module({
  imports: [ProdutosModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
