import { IsString, IsNotEmpty, Min, IsInt, IsBoolean } from "class-validator";


export class CreateCollectionDto {

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    type: string
 
    @IsInt()
    @Min(0)
    quantity: number

    @IsInt()
    @Min(0)
    pricePerUnit: number

    @IsBoolean()
    hasImage: boolean = false
}