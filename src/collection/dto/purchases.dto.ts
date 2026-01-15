import { IsNotEmpty, IsArray, ValidateNested } from "class-validator";
import { CreateCollectionDto } from "./create-collection.dto";
import { Type } from "class-transformer";

export class PurchasesDto {

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCollectionDto)
  purchases: CreateCollectionDto[];
}
