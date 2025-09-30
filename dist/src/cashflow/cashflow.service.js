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
exports.CashflowService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CashflowService = class CashflowService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async snapshot(period) {
        const [y, m] = period.split('-').map(Number);
        const from = new Date(Date.UTC(y, m - 1, 1));
        const to = new Date(Date.UTC(y, m, 0, 23, 59, 59));
        const tx = await this.prisma.transaction.findMany({ where: { trxDate: { gte: from, lte: to } }, select: { amountMinor: true } });
        const total = tx.reduce((s, t) => s + Number(t.amountMinor), 0);
        return { period, incomeMinor: 0, fixedExpenseMinor: 0, variableExpenseMinor: 0, microSpendMinor: 0, surplusMinor: total };
    }
};
exports.CashflowService = CashflowService;
exports.CashflowService = CashflowService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CashflowService);
//# sourceMappingURL=cashflow.service.js.map