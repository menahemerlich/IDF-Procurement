import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, UseInterceptors, UploadedFile, ParseFilePipeBuilder, HttpStatus, MaxFileSizeValidator, FileTypeValidator, ParseFilePipe } from '@nestjs/common';
import { CollectionService, } from './collection.service';
import { PurchasesDto } from './dto/purchases.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { SalesDto } from './dto/salesDto.dto';

@Controller('collection')
export class CollectionController {
  constructor(private readonly collectionService: CollectionService) { }

  @Post('transactions/purchase')
  buy(@Body(ValidationPipe) purchases: PurchasesDto) {
    return this.collectionService.buy(purchases);
  }

  @Post('transactions/sell')
  sell(@Body(ValidationPipe) sales: SalesDto) {
    return this.collectionService.sell(sales);
  }

  @Post('images/check/:itemId')
  @UseInterceptors(FileInterceptor('file'))
  uploadFileAndValidate(
    @Param('itemId') itemId: number,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 2420890 }),
          new FileTypeValidator({ fileType: 'PNG' }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    return { itemId: itemId, isValid: true, reason: file};
  }
}
