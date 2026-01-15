import { Module } from '@nestjs/common';
import { ImagesController } from './images.controller';
import { ImagesService } from './images.service';
import { ImageValidationService } from './image-validation.service';
import { CollectionModule } from 'src/collection/collection.module';

@Module({
    imports: [CollectionModule],
    controllers: [ImagesController],
    providers: [
        ImagesService,
        ImageValidationService,
    ],
})
export class ImagesModule { }
