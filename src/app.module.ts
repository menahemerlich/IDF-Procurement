import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CollectionModule } from './collection/collection.module';
import { ImagesController } from './images/images.controller';
import { ImagesService } from './images/images.service';
import { ImagesModule } from './images/images.module';
import { ImageValidationService } from './images/image-validation.service';

@Module({
  imports: [CollectionModule, ImagesModule],
  controllers: [AppController, ImagesController],
  providers: [AppService, ImagesService, ImageValidationService],
})
export class AppModule {}
