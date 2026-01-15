import { Collection } from "./collection.entity";

export const collectionProviders = [
    {
        provide: 'COLLECTION_REPOSITORY',
        useValue: Collection
    }
]