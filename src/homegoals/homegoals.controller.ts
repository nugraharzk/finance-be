
import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { HomeGoalsService } from './homegoals.service';
import { CreateHomeGoalDto } from './dto/create-home-goal.dto';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@ApiTags('Home Purchase')
@Controller('home-goals')
export class HomeGoalsController {
  constructor(private readonly service: HomeGoalsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateHomeGoalDto) { return this.service.create(dto); }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  get(@Param('id') id: string) { return this.service.get(id); }
}
