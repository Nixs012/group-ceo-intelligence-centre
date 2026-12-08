import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthService } from './health.service';
import { HealthCheckResponse, HealthCheckResponseSchema } from '@gcic/shared';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Application health status',
    schema: { $ref: '#/components/schemas/HealthCheckResponse' },
  })
  async check(): Promise<HealthCheckResponse> {
    return this.healthService.check();
  }
}