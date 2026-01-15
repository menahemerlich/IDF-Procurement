import { Sequelize } from 'sequelize-typescript';
import { Collection } from 'src/collection/entities/collection.entity';

export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async () => {
      const port = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3307;
      const sequelize = new Sequelize({
        dialect: 'mysql',
        host: process.env.DB_HOST ?? 'localhost',
        port,
        username: process.env.DB_USER ?? 'appuser3',
        password: process.env.DB_PASSWORD ?? 'apppass3',
        database: process.env.DB_NAME ?? 'idf_db',
      });
      sequelize.addModels([Collection]);
      await sequelize.sync();
      return sequelize;
    },
  },
];