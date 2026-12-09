import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { AuthContext } from './auth.service';

export const Authenticated = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthContext => {
    return context.switchToHttp().getRequest().auth as AuthContext;
  },
);
