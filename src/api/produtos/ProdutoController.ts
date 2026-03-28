import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { CreateProdutoDto } from "src/domain/entities/CreateProdutoDto";
import { UpdateProdutoDto } from "src/domain/entities/UpdateProdutoDto";
import { AdicionarProduto } from "src/usecases/AdicionarProduto";
import { EditarProduto } from "src/usecases/EditarProduto";
import { ExcluirProduto } from "src/usecases/ExcluirProduto";
import { ListarProdutos } from "src/usecases/ListarProdutos";
import { ResgatarProduto } from "src/usecases/ResgatarProduto";

@Controller('produtos')
export class ProdutosController {
    constructor(
        private readonly adicionarProduto: AdicionarProduto,
        private readonly editarProduto: EditarProduto,
        private readonly excluirProduto: ExcluirProduto,
        private readonly listarProdutos: ListarProdutos,
        private readonly resgatarProduto: ResgatarProduto,
    ) {}

    @Post()
    create(@Body() createProdutoDto: CreateProdutoDto) {
        return this.adicionarProduto.executar(createProdutoDto as any);
    }

    @Get()
    findAll() {
        return this.listarProdutos.executar();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.resgatarProduto.executar(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateProdutoDto: UpdateProdutoDto) {
        return this.editarProduto.executar(+id, updateProdutoDto as any);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.excluirProduto.executar(+id);
    }
}
