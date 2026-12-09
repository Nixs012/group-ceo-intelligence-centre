import { INestApplication } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import { HealthCheckResponse } from '@gcic/shared'
import { DatabaseService } from '../database/database.service'
import { HealthController } from './health.controller'
import { HealthService } from './health.service'

describe('Health endpoint', () => {
  let app: INestApplication
  const databaseService = {
    checkConnection: jest.fn<Promise<void>, []>(),
  }

  beforeEach(async () => {
    databaseService.checkConnection.mockReset()

    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        HealthService,
        { provide: DatabaseService, useValue: databaseService },
      ],
    }).compile()

    app = moduleRef.createNestApplication()
    app.setGlobalPrefix('api/v1')
    await app.listen(0)
  })

  afterEach(async () => {
    await app.close()
  })

  it('returns an HTTP health response when the database is available', async () => {
    databaseService.checkConnection.mockResolvedValue(undefined)

    const response = await fetch(`${await app.getUrl()}/api/v1/health`)
    const body = (await response.json()) as HealthCheckResponse

    expect(response.status).toBe(200)
    expect(body.status).toBe('ok')
    expect(body.checks).toEqual([
      expect.objectContaining({ name: 'database', status: 'up' }),
    ])
  })

  it('reports database failure without taking down the health endpoint', async () => {
    databaseService.checkConnection.mockRejectedValue(
      new Error('database unavailable'),
    )

    const response = await fetch(`${await app.getUrl()}/api/v1/health`)
    const body = (await response.json()) as HealthCheckResponse

    expect(response.status).toBe(200)
    expect(body.status).toBe('down')
    expect(body.checks).toEqual([
      expect.objectContaining({
        name: 'database',
        status: 'down',
        message: 'database unavailable',
      }),
    ])
  })
})
