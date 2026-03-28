import { Module } from '@nestjs/common';
import { LivrosService } from './impl/livros.service';
import { LivrosController } from './livros.controller';
import { LivrosRepository } from './impl/livros.repository';
import { ILivrosService } from './interfaces/ilivros.service';
import { ILivrosRepository } from './interfaces/ilivros.repository';

@Module({
  controllers: [LivrosController],
  providers: [
    { 
      provide: ILivrosService, 
      useClass: LivrosService,
    },
    { 
      provide: ILivrosRepository, 
      useClass: LivrosRepository,
    },
    
  ],
})
export class LivrosModule {}
