
import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@ApiTags('Transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly service: TransactionsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  list(@Query('from') from?: string, @Query('to') to?: string) {
    return this.service.list({ from, to });
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateTransactionDto) {
    return this.service.create(dto);
  }
}
