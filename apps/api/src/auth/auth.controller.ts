import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { Request } from 'express';
import { ChangePasswordDto, LoginDto } from './dto';
import { Authenticated } from './auth-context.decorator';
import { AuthContext, AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';

const SESSION_COOKIE = 'gcic_session';

function validateSameOrigin(req: Pick<Request, 'headers'>): void {
  const origin = req.headers.origin;
  if (!origin) return;
  const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  if (!allowedOrigins.includes(origin)) {
    throw new UnauthorizedException();
  }
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    validateSameOrigin(req);
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const result = await this.authService.login(dto.email, dto.password, ip);
    const secure = process.env.NODE_ENV === 'production';
    res.cookie(SESSION_COOKIE, result.token, {
      httpOnly: true,
      secure,
      sameSite: 'strict',
      expires: result.expiresAt,
      path: '/',
    });
    return { user: result.user };
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AuthGuard)
  async logout(
    @Req() req: Request & { sessionToken: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    validateSameOrigin(req);
    await this.authService.logout(req.sessionToken);
    res.cookie(SESSION_COOKIE, '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      expires: new Date(0),
      path: '/',
    });
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@Authenticated() auth: AuthContext) {
    return { user: auth.user };
  }

  @Post('password')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AuthGuard)
  async changePassword(
    @Req() req: Request & { sessionToken: string },
    @Body() dto: ChangePasswordDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    validateSameOrigin(req);
    await this.authService.changePassword(req.sessionToken, dto.currentPassword, dto.newPassword);
    res.cookie(SESSION_COOKIE, '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      expires: new Date(0),
      path: '/',
    });
  }
}
