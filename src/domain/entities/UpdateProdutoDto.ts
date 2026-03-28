import { PartialType } from "@nestjs/mapped-types";
import { CreateProdutoDto } from "./CreateProdutoDto";

export class UpdateProdutoDto extends PartialType(CreateProdutoDto) {
};