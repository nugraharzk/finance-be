
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHomeGoalDto } from './dto/create-home-goal.dto';

@Injectable()
export class HomeGoalsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateHomeGoalDto) {
    const hh = await this.prisma.household.findFirst();
    if (!hh) throw new NotFoundException('No household found');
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

  async get(id: string) {
    const goal = await this.prisma.homePurchaseGoal.findUnique({ where: { id } });
    if (!goal) throw new NotFoundException();
    return { goal, progressMinor: 0, totalRequiredMinor: Number(goal.propertyBudgetMinor) * (goal.dpPct + goal.acquisitionCostPct) / 100, etaMonths: null };
  }
}
