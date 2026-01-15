import { Inject, Injectable } from '@nestjs/common';
import { CreateCollectionDto } from './dto/create-collection.dto';
import { Collection } from './entities/collection.entity';
import { PurchasesDto } from './dto/purchases.dto';
import { readFile, writrFile, isEnough } from 'src/utils/fileFunctions';
import { SalesDto } from './dto/salesDto.dto';

@Injectable()
export class CollectionService {

  constructor(
    @Inject('COLLECTION_REPOSITORY')
    private collectionRepository: typeof Collection,
  ) { }

  async buy(buyList: PurchasesDto) {
    const results: any[] = []
    let purchaseAmount: number = 0
    for (const item of buyList.purchases) {
      const budger = await readFile()
      purchaseAmount += (item.pricePerUnit * item.quantity)
      if (!isEnough(budger.currentBudget, purchaseAmount)) {
        return `You don't have enough money to purchase.`
      }
      const items = await this.collectionRepository.findAll({ where: { name: item.name } })
      if (items.length > 0) {
        await this.collectionRepository.update({ "quantity": item.quantity + items[0].dataValues.quantity }, { where: { name: item.name } })
        await this.collectionRepository.findAll({ where: { name: item.name } })
        results.push({ "id": items[0].dataValues.id, "newQuantity": item.quantity, "spent": item.pricePerUnit * item.quantity })
      } else {
        await this.collectionRepository.create({ name: item.name, type: item.type, quantity: item.quantity, pricePerUnit: item.pricePerUnit })
        const items = await this.collectionRepository.findAll({ where: { name: item.name } })
        results.push({ "id": items[0].dataValues.id, "newQuantity": item.quantity, "spent": item.pricePerUnit * item.quantity })
      }
      await writrFile(budger.currentBudget - purchaseAmount)
    }
    return results
  }

  async sell(salesKist: SalesDto) {
    const results: any[] = []
    let purchaseAmount: number = 0
    for (const item of salesKist.sales) {
      const budger = await readFile()
      const items = await this.collectionRepository.findAll({ where: { id: item.id } })
      if (items.length > 0) {
        if ((items[0].dataValues.quantity - item.quantity) < 0){
          return 'There are not enough items for sale.'
        }
        await this.collectionRepository.update({ "quantity": items[0].dataValues.quantity - item.quantity }, { where: { id: item.id } })
        results.push({ "id": item.id, "newQuantity": item.quantity})
        purchaseAmount += ((items[0].dataValues.pricePerUnit * item.quantity) * 0.9)
      } else {
        return 'Item does not exist.'
      }
      await writrFile(budger.currentBudget + purchaseAmount)
    }
    return results
  }
}




