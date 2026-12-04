import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle, type MySql2Database } from 'drizzle-orm/mysql2';
import { createPool } from 'mysql2/promise';
import * as schema from './schema';

export const DRIZZLE = Symbol('DRIZZLE');
export type Database = MySql2Database<typeof schema>;

@Global()
@Module({
  providers: [
    {
      provide: DRIZZLE,
      inject: [ConfigService],
      useFactory: (config: ConfigService): Database => {
        const pool = createPool({
          host: config.getOrThrow<string>('DB_HOST'),
          port: config.get<number>('DB_PORT', 3306),
          user: config.getOrThrow<string>('DB_USER'),
          password: config.get<string>('DB_PASSWORD'),
          database: config.getOrThrow<string>('DB_NAME'),
        });
        return drizzle(pool, { schema, mode: 'default' });
      },
    },
  ],
  exports: [DRIZZLE],
})
export class DatabaseModule {}
