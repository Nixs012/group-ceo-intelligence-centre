import { Injectable, UnauthorizedException } from '@nestjs/common';
import { and, eq, gt, isNull } from 'drizzle-orm';
import { createHash, randomBytes } from 'crypto';
import { DatabaseService } from '../database/database.service';
import { sessions, users, User } from '../database/schema';
import { PasswordService } from './password.service';

export type AuthContext = {
  user: Pick<User, 'id' | 'email' | 'displayName' | 'role'>;
  sessionId: string;
};

@Injectable()
export class AuthService {
  private readonly loginAttempts = new Map<string, { count: number; resetAt: number }>();

  constructor(
    private readonly database: DatabaseService,
    private readonly passwordService: PasswordService,
  ) {}

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private checkLoginRateLimit(email: string, ip: string): void {
    const key = `${ip}:${email}`;
    const now = Date.now();
    const entry = this.loginAttempts.get(key);
    if (!entry || entry.resetAt <= now) {
      this.loginAttempts.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
      return;
    }
    if (entry.count >= 5) {
      throw new UnauthorizedException('Invalid email or password');
    }
    entry.count += 1;
  }

  async login(email: string, password: string, ip: string): Promise<{ token: string; expiresAt: Date; user: AuthContext['user'] }> {
    const normalizedEmail = this.normalizeEmail(email);
    this.checkLoginRateLimit(normalizedEmail, ip);

    const [user] = await this.database.db
      .select()
      .from(users)
      .where(eq(users.email, normalizedEmail))
      .limit(1);

    const invalid = new UnauthorizedException('Invalid email or password');
    if (!user || !user.isActive) throw invalid;

    const valid = await this.passwordService.verify(password, user.passwordHash);
    if (!valid) throw invalid;

    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 12 * 60 * 60 * 1000);
    await this.database.db.insert(sessions).values({
      userId: user.id,
      tokenHash: this.hashToken(token),
      expiresAt,
    }).returning();

    const attempts = this.loginAttempts.get(`${ip}:${normalizedEmail}`);
    if (attempts) this.loginAttempts.delete(`${ip}:${normalizedEmail}`);

    return {
      token,
      expiresAt,
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
      },
    };
  }

  async getContext(token: string): Promise<AuthContext | null> {
    const tokenHash = this.hashToken(token);
    const now = new Date();
    const [row] = await this.database.db
      .select({
        sessionId: sessions.id,
        id: users.id,
        email: users.email,
        displayName: users.displayName,
        role: users.role,
        isActive: users.isActive,
      })
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(and(
        eq(sessions.tokenHash, tokenHash),
        isNull(sessions.revokedAt),
        gt(sessions.expiresAt, now),
      ))
      .limit(1);

    if (!row || !row.isActive) return null;

    await this.database.db
      .update(sessions)
      .set({ lastUsedAt: now })
      .where(eq(sessions.id, row.sessionId));

    return {
      sessionId: row.sessionId,
      user: {
        id: row.id,
        email: row.email,
        displayName: row.displayName,
        role: row.role,
      },
    };
  }

  async logout(token: string): Promise<void> {
    const context = await this.getContext(token);
    if (!context) return;
    await this.database.db
      .update(sessions)
      .set({ revokedAt: new Date() })
      .where(eq(sessions.id, context.sessionId));
  }

  async changePassword(token: string, currentPassword: string, newPassword: string): Promise<void> {
    const context = await this.getContext(token);
    if (!context) throw new UnauthorizedException();

    const [user] = await this.database.db
      .select()
      .from(users)
      .where(eq(users.id, context.user.id))
      .limit(1);

    if (!user || !(await this.passwordService.verify(currentPassword, user.passwordHash))) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    if (currentPassword === newPassword) {
      throw new UnauthorizedException('New password must be different from the current password');
    }

    const passwordHash = await this.passwordService.hash(newPassword);
    const now = new Date();
    await this.database.db
      .update(users)
      .set({ passwordHash, passwordChangedAt: now, updatedAt: now })
      .where(eq(users.id, user.id));
    await this.database.db
      .update(sessions)
      .set({ revokedAt: now })
      .where(eq(sessions.userId, user.id));
  }
}
