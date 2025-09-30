
import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CashflowService } from './cashflow.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@ApiTags('Cashflow & Impact')
@Controller('cashflow')
export class CashflowController {
  constructor(private readonly service: CashflowService) {}

  @UseGuards(JwtAuthGuard)
  @Get('snapshot')
  snapshot(@Query('period') period: string) {
    return this.service.snapshot(period);
  }
}
