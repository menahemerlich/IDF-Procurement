
import { Min, IsInt ,IsNotEmpty, IsArray, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

export class SalesDto {

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SaleDto)
  sales: SaleDto[];
}

export class SaleDto {

    @IsInt()
    @Min(0)
    id: number;
 
    @IsInt()
    @Min(0)
    quantity: number

}