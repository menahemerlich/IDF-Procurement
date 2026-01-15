import { Inject, Injectable } from '@nestjs/common';
import { ImageValidationService } from './image-validation.service';
import { Collection } from 'src/collection/entities/collection.entity';

@Injectable()
export class ImagesService {
  constructor(
    private readonly validator: ImageValidationService,
    @Inject('COLLECTION_REPOSITORY')
        private collectionRepository: typeof Collection,
  ) {}

  checkImage(itemId: string, file?: Express.Multer.File) {
    return this.validator.validate(itemId, file);
  }

  async setImage(itemId: string, file?: Express.Multer.File) {
    const validationResult = this.validator.validate(itemId, file);

    if (!validationResult.isValid) {
      return validationResult;
    }

    await this.collectionRepository.update({hasImage: true},{where: {id :itemId}})
    return await this.collectionRepository.findOne({where: {id :itemId}})
     
  }
}
