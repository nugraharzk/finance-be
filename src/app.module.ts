
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TerminusModule } from '@nestjs/terminus';
import { PrismaModule } from './prisma/prisma.module';
import { TransactionsModule } from './transactions/transactions.module';
import { CashflowModule } from './cashflow/cashflow.module';
import { HomeGoalsModule } from './homegoals/homegoals.module';
import { PropertiesModule } from './properties/properties.module';
import { MortgagesModule } from './mortgages/mortgages.module';
import { InvestmentsModule } from './investments/investments.module';
import { AuthModule } from './auth/auth.module';
import { UsersController } from './users/users.controller';
import { HouseholdsController } from './households/households.controller';
import { HealthController } from './health/health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TerminusModule,
    PrismaModule,
    AuthModule,
    TransactionsModule,
    CashflowModule,
    HomeGoalsModule,
    PropertiesModule,
    MortgagesModule,
    InvestmentsModule,
  ],
  controllers: [UsersController, HouseholdsController, HealthController],
})
export class AppModule {}
