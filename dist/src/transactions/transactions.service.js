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
exports.TransactionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TransactionsService = class TransactionsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(params) {
        return this.prisma.transaction.findMany({
            where: {
                ...(params.from ? { trxDate: { gte: new Date(params.from) } } : {}),
                ...(params.to ? { trxDate: { lte: new Date(params.to) } } : {}),
            },
            orderBy: { trxDate: 'desc' },
            take: 200,
        });
    }
    async create(dto) {
        const acc = await this.prisma.account.findFirstOrThrow({ where: { id: dto.accountId } });
        const created = await this.prisma.transaction.create({
            data: {
                accountId: dto.accountId,
                householdId: acc.householdId,
                categoryId: dto.categoryId ?? null,
                amountMinor: BigInt(dto.amountMinor),
                trxDate: new Date(dto.trxDate),
                note: dto.note ?? null,
            },
        });
        return created;
    }
};
exports.TransactionsService = TransactionsService;
exports.TransactionsService = TransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TransactionsService);
//# sourceMappingURL=transactions.service.js.map