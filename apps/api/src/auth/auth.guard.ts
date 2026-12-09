import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

export function getSessionToken(cookieHeader: string | undefined): string | null {
  if (!cookieHeader) return null;
  const cookie = cookieHeader
    .split(';')
    .map((item) => item.trim())
    .find((item) => item.startsWith('gcic_session='));
  if (!cookie) return null;
  const value = cookie.slice('gcic_session='.length);
  return value ? decodeURIComponent(value) : null;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = getSessionToken(request.headers.cookie);
    if (!token) throw new UnauthorizedException();

    const auth = await this.authService.getContext(token);
    if (!auth) throw new UnauthorizedException();

    request.auth = auth;
    request.sessionToken = token;
    return true;
  }
}
