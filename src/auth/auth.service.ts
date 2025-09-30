
import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { JwtPayload } from './types/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService, private cfg: ConfigService) {}

  async register(email: string, password: string, name: string) {
    const exists = await this.prisma.user.findUnique({ where: { email } });
    if (exists) throw new ConflictException('Email already used');
    const hash = await bcrypt.hash(password, 10);
    const user = await this.prisma.user.create({ data: { email, name, password: hash } });
    const hh = await this.prisma.household.create({ data: { name: `${name}'s Household` } });
    await this.prisma.householdMember.create({ data: { userId: user.id, householdId: hh.id, role: 'OWNER' } });
    return this.issueTokens(user.id, user.email, hh.id, 'OWNER');
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException();
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new UnauthorizedException();
    const mem = await this.prisma.householdMember.findFirst({ where: { userId: user.id } });
    return this.issueTokens(user.id, user.email, mem?.householdId, mem?.role || 'VIEWER');
  }

  private async issueTokens(userId: string, email: string, hhId?: string, role?: string) {
    const payload = { sub: userId, email, hhId, role };
    const access = await this.jwt.signAsync(payload);
    const refresh = await this.signRefresh(payload);
    return { accessToken: access, refreshToken: refresh };
  }

  private async signRefresh(payload: JwtPayload) {
    const secret = this.cfg.get<string>('JWT_REFRESH_SECRET');
    const ttl = Number(this.cfg.get('JWT_REFRESH_TTL') || 2592000);
    const token = await this.jwt.signAsync(payload, { secret, expiresIn: ttl });
    await this.prisma.refreshToken.create({ data: { userId: payload.sub, token, expiresAt: new Date(Date.now() + ttl * 1000) } });
    return token;
  }

  async refresh(userId: string, token: string) {
    const rec = await this.prisma.refreshToken.findUnique({ where: { token } });
    if (!rec || rec.isRevoked || rec.userId !== userId || rec.expiresAt < new Date()) throw new UnauthorizedException();
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: userId } });
    const mem = await this.prisma.householdMember.findFirst({ where: { userId } });
    return this.issueTokens(user.id, user.email, mem?.householdId, mem?.role || 'VIEWER');
  }
}
