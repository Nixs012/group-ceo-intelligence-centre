import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool: Pool;
  public db: NodePgDatabase<typeof schema>;

  constructor(private configService: ConfigService) {
    // Read connection string, falling back to Docker defaults
    const connectionString = this.configService.get<string>('DATABASE_URL') ||
      `postgresql://gcic:gcic_dev_password@${process.env.POSTGRES_HOST || 'localhost'}:${process.env.POSTGRES_PORT || 5432}/${process.env.POSTGRES_DB || 'gcic'}`;

    this.pool = new Pool({
      connectionString,
      connectionTimeoutMillis: 5000,
      max: 10,
    });

    this.db = drizzle(this.pool, { schema });
  }

  async onModuleInit() {
    await this.checkConnection();
  }

  async onModuleDestroy() {
    await this.pool.end();
  }

  async checkConnection(): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('SELECT 1');
    } finally {
      client.release();
    }
  }

  getDb(): NodePgDatabase<typeof schema> {
    return this.db;
  }
}