import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PasswordService } from './password.service';
import { DatabaseService } from '../database/database.service';

function userRow(passwordHash: string) {
  return {
    id: '00000000-0000-4000-8000-000000000001',
    email: 'admin@example.invalid',
    passwordHash,
    displayName: 'Initial Administrator',
    role: 'admin',
    isActive: true,
  };
}

describe('AuthService', () => {
  const passwordService = new PasswordService();

  function createDatabase(user: ReturnType<typeof userRow> | undefined) {
    const limit = jest.fn(async () => (user ? [user] : []));
    const where = jest.fn(() => ({ limit }));
    const from = jest.fn(() => ({ where }));
    const insertValues = jest.fn(() => ({
      returning: jest.fn(async () => [{ id: 'session-id' }]),
    }));
    const updateWhere = jest.fn(async () => undefined);

    return {
      db: {
        select: jest.fn(() => ({ from })),
        insert: jest.fn(() => ({ values: insertValues })),
        update: jest.fn(() => ({
          set: jest.fn(() => ({ where: updateWhere })),
        })),
      },
    };
  }

  it('accepts valid login credentials', async () => {
    const passwordHash = await passwordService.hash('correct horse battery');
    const database = createDatabase(userRow(passwordHash));
    const service = new AuthService(database as unknown as DatabaseService, passwordService);

    const result = await service.login(
      'admin@example.invalid',
      'correct horse battery',
      '127.0.0.1',
    );

    expect(result.user.email).toBe('admin@example.invalid');
    expect(result.token).toHaveLength(64);
  });

  it('rejects invalid credentials with a generic error', async () => {
    const passwordHash = await passwordService.hash('correct horse battery');
    const database = createDatabase(userRow(passwordHash));
    const service = new AuthService(database as unknown as DatabaseService, passwordService);

    await expect(
      service.login('admin@example.invalid', 'incorrect password', '127.0.0.2'),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejects login for an unknown account without revealing account existence', async () => {
    const database = createDatabase(undefined);
    const service = new AuthService(database as unknown as DatabaseService, passwordService);

    await expect(
      service.login('missing@example.invalid', 'correct horse battery', '127.0.0.3'),
    ).rejects.toThrow('Invalid email or password');
  });

  it('can revoke a session during logout', async () => {
    const passwordHash = await passwordService.hash('correct horse battery');
    const database = createDatabase(userRow(passwordHash));
    const service = new AuthService(database as unknown as DatabaseService, passwordService);
    jest.spyOn(service, 'getContext').mockResolvedValue({
      sessionId: 'session-id',
      user: {
        id: '00000000-0000-4000-8000-000000000001',
        email: 'admin@example.invalid',
        displayName: 'Initial Administrator',
        role: 'admin',
      },
    });

    await service.logout('token');
    expect(database.db.update).toHaveBeenCalled();
  });

  it('treats an expired or revoked session as unavailable', async () => {
    const getContextDatabase = {
      db: {
        select: jest.fn(() => ({
          from: jest.fn(() => ({
            innerJoin: jest.fn(() => ({
              where: jest.fn(() => ({ limit: jest.fn(async () => []) })),
            })),
          })),
        })),
        update: jest.fn(),
      },
    };
    const service = new AuthService(getContextDatabase as unknown as DatabaseService, passwordService);

    await expect(service.getContext('expired-or-revoked-token')).resolves.toBeNull();
  });
});
