import { Module } from '@nestjs/common';
import { ProdutosModule } from './api/produtos/ProdutosModule';

@Module({
  imports: [ProdutosModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
