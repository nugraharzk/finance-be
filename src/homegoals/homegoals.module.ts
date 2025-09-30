
import { Module } from '@nestjs/common';
import { HomeGoalsController } from './homegoals.controller';
import { HomeGoalsService } from './homegoals.service';

@Module({ controllers: [HomeGoalsController], providers: [HomeGoalsService] })
export class HomeGoalsModule {}
