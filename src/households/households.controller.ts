
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/types/jwt-payload.interface';

@ApiTags('Users & Households')
@Controller('households')
export class HouseholdsController {
  constructor(private prisma: PrismaService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@CurrentUser() u: AuthenticatedUser) {
    return this.prisma.household.findMany({
      where: { members: { some: { userId: u.sub } } },
      include: { members: true },
    });
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@CurrentUser() u: AuthenticatedUser, @Body() body: { name: string }) {
    const hh = await this.prisma.household.create({ data: { name: body.name } });
    await this.prisma.householdMember.create({ data: { userId: u.sub, householdId: hh.id, role: 'OWNER' } });
    return hh;
  }
}
