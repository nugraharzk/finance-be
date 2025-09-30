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
exports.HomeGoalsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let HomeGoalsService = class HomeGoalsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const hh = await this.prisma.household.findFirst();
        if (!hh)
            throw new common_1.NotFoundException('No household found');
        const goal = await this.prisma.homePurchaseGoal.create({
            data: {
                householdId: hh.id,
                propertyBudgetMinor: BigInt(dto.propertyBudgetMinor),
                dpPct: dto.dpPct,
                acquisitionCostPct: dto.acquisitionCostPct,
                targetArea: dto.targetArea ?? null,
                targetType: dto.targetType,
                targetDate: dto.targetDate ? new Date(dto.targetDate) : null,
                status: 'ACTIVE',
            },
        });
        return goal;
    }
    async get(id) {
        const goal = await this.prisma.homePurchaseGoal.findUnique({ where: { id } });
        if (!goal)
            throw new common_1.NotFoundException();
        return { goal, progressMinor: 0, totalRequiredMinor: Number(goal.propertyBudgetMinor) * (goal.dpPct + goal.acquisitionCostPct) / 100, etaMonths: null };
    }
};
exports.HomeGoalsService = HomeGoalsService;
exports.HomeGoalsService = HomeGoalsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HomeGoalsService);
//# sourceMappingURL=homegoals.service.js.map