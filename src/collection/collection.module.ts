import { Module } from '@nestjs/common';
import { CollectionService } from './collection.service';
import { CollectionController } from './collection.controller';
import { collectionProviders } from './entities/collection.providers';
import { DatabaseModule } from 'src/db/databade.module';

@Module({
  imports: [DatabaseModule],
  controllers: [CollectionController],
  providers: [CollectionService,
  ...collectionProviders,],
  exports: [
    ...collectionProviders, 
  ],
})
export class CollectionModule {}



