import { Injectable } from '@nestjs/common';
import { HealthCheckResponse, HealthCheckResponseSchema } from '@gcic/shared';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class HealthService {
  constructor(private readonly databaseService: DatabaseService) {}

  async check(): Promise<HealthCheckResponse> {
    const startTime = Date.now();
    const checks = await Promise.all([
      this.checkDatabase(),
    ]);

    const overallStatus = checks.every(c => c.status === 'up') ? 'ok' :
                          checks.some(c => c.status === 'down') ? 'down' : 'degraded';

    return {
      status: overallStatus,
      version: process.env.npm_package_version || '1.0.0',
      timestamp: new Date().toISOString(),
      checks,
    };
  }

  private async checkDatabase(): Promise<HealthCheckResponse['checks'][0]> {
    const startTime = Date.now();
    try {
      await this.databaseService.checkConnection();
      return {
        name: 'database',
        status: 'up',
        latencyMs: Date.now() - startTime,
        message: 'Database connection successful',
      };
    } catch (error) {
      return {
        name: 'database',
        status: 'down',
        latencyMs: Date.now() - startTime,
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}