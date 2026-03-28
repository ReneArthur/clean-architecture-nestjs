import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreateLivroDto } from './dto/create-livro.dto';
import { UpdateLivroDto } from './dto/update-livro.dto';
import { ILivrosService } from './interfaces/ilivros.service';

@Controller('livros')
export class LivrosController {
  constructor(private readonly ilivrosService: ILivrosService) {}

  @Post()
  create(@Body() createLivroDto: CreateLivroDto) {
    return this.ilivrosService.create(createLivroDto);
  }

  @Get()
  findAll() {
    return this.ilivrosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ilivrosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLivroDto: UpdateLivroDto) {
    return this.ilivrosService.update(+id, updateLivroDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ilivrosService.remove(+id);
  }
}
