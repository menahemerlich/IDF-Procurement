import { Controller, Post, Body, ValidationPipe, } from '@nestjs/common';
import { CollectionService, } from './collection.service';
import { PurchasesDto } from './dto/purchases.dto';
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

}
