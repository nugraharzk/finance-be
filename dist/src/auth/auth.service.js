"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcrypt");
const jwt_1 = require("@nestjs/jwt");
const prisma_service_1 = require("../prisma/prisma.service");
const config_1 = require("@nestjs/config");
let AuthService = class AuthService {
    constructor(prisma, jwt, cfg) {
        this.prisma = prisma;
        this.jwt = jwt;
        this.cfg = cfg;
    }
    async register(email, password, name) {
        const exists = await this.prisma.user.findUnique({ where: { email } });
        if (exists)
            throw new common_1.ConflictException('Email already used');
        const hash = await bcrypt.hash(password, 10);
        const user = await this.prisma.user.create({ data: { email, name, password: hash } });
        const hh = await this.prisma.household.create({ data: { name: `${name}'s Household` } });
        await this.prisma.householdMember.create({ data: { userId: user.id, householdId: hh.id, role: 'OWNER' } });
        return this.issueTokens(user.id, user.email, hh.id, 'OWNER');
    }
    async login(email, password) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user)
            throw new common_1.UnauthorizedException();
        const ok = await bcrypt.compare(password, user.password);
        if (!ok)
            throw new common_1.UnauthorizedException();
        const mem = await this.prisma.householdMember.findFirst({ where: { userId: user.id } });
        return this.issueTokens(user.id, user.email, mem?.householdId, mem?.role || 'VIEWER');
    }
    async issueTokens(userId, email, hhId, role) {
        const payload = { sub: userId, email, hhId, role };
        const access = await this.jwt.signAsync(payload);
        const refresh = await this.signRefresh(payload);
        return { accessToken: access, refreshToken: refresh };
    }
    async signRefresh(payload) {
        const secret = this.cfg.get('JWT_REFRESH_SECRET');
        const ttl = Number(this.cfg.get('JWT_REFRESH_TTL') || 2592000);
        const token = await this.jwt.signAsync(payload, { secret, expiresIn: ttl });
        await this.prisma.refreshToken.create({ data: { userId: payload.sub, token, expiresAt: new Date(Date.now() + ttl * 1000) } });
        return token;
    }
    async refresh(userId, token) {
        const rec = await this.prisma.refreshToken.findUnique({ where: { token } });
        if (!rec || rec.isRevoked || rec.userId !== userId || rec.expiresAt < new Date())
            throw new common_1.UnauthorizedException();
        const user = await this.prisma.user.findUniqueOrThrow({ where: { id: userId } });
        const mem = await this.prisma.householdMember.findFirst({ where: { userId } });
        return this.issueTokens(user.id, user.email, mem?.householdId, mem?.role || 'VIEWER');
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, jwt_1.JwtService, config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map