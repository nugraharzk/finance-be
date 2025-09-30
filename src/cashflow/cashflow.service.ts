
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CashflowService {
  constructor(private readonly prisma: PrismaService) {}

  async snapshot(period: string) {
    const [y, m] = period.split('-').map(Number);
    const from = new Date(Date.UTC(y, m - 1, 1));
    const to = new Date(Date.UTC(y, m, 0, 23, 59, 59));
    const tx = await this.prisma.transaction.findMany({ where: { trxDate: { gte: from, lte: to } }, select: { amountMinor: true } });
    const total = tx.reduce((s, t) => s + Number(t.amountMinor), 0);
    return { period, incomeMinor: 0, fixedExpenseMinor: 0, variableExpenseMinor: 0, microSpendMinor: 0, surplusMinor: total };
  }
}
