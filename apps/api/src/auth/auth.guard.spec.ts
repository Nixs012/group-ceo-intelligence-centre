import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard, getSessionToken } from './auth.guard';
import { AuthService } from './auth.service';

function contextWithCookie(cookie?: string): ExecutionContext {
  const request: { headers: { cookie?: string } } = {
    headers: cookie ? { cookie } : {},
  };
  return {
    switchToHttp: () => ({ getRequest: () => request }),
  } as ExecutionContext;
}

describe('AuthGuard', () => {
  it('extracts only the GCIC session cookie', () => {
    expect(getSessionToken('theme=dark; gcic_session=session-token; other=x')).toBe('session-token');
    expect(getSessionToken('theme=dark')).toBeNull();
  });

  it('allows a valid server-managed session', async () => {
    const auth = {
      sessionId: 'session-id',
      user: {
        id: 'user-id',
        email: 'admin@example.invalid',
        displayName: 'Initial Administrator',
        role: 'admin',
      },
    };
    const guard = new AuthGuard({
      getContext: jest.fn(async () => auth),
    } as unknown as AuthService);
    const context = contextWithCookie('gcic_session=valid-token');

    await expect(guard.canActivate(context)).resolves.toBe(true);
  });

  it('rejects requests with no session or an unavailable session', async () => {
    const guard = new AuthGuard({
      getContext: jest.fn(async () => null),
    } as unknown as AuthService);

    await expect(guard.canActivate(contextWithCookie())).rejects.toBeInstanceOf(UnauthorizedException);
    await expect(
      guard.canActivate(contextWithCookie('gcic_session=expired-token')),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
