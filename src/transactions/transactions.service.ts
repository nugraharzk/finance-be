
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(params: { from?: string; to?: string }) {
    return this.prisma.transaction.findMany({
      where: {
        ...(params.from ? { trxDate: { gte: new Date(params.from) } } : {}),
        ...(params.to ? { trxDate: { lte: new Date(params.to) } } : {}),
      },
      orderBy: { trxDate: 'desc' },
      take: 200,
    });
  }

  async create(dto: CreateTransactionDto) {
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
}
