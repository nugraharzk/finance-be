
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, IsIn, IsDateString } from 'class-validator';

export class CreateHomeGoalDto {
  @ApiProperty() @IsInt() propertyBudgetMinor!: number;
  @ApiProperty({ default: 20 }) @IsInt() dpPct!: number;
  @ApiProperty({ default: 8 }) @IsInt() acquisitionCostPct!: number;
  @ApiProperty({ required: false }) @IsOptional() @IsString() targetArea?: string;
  @ApiProperty({ enum: ['PRIMARY','INVESTMENT'] }) @IsIn(['PRIMARY','INVESTMENT']) targetType!: 'PRIMARY'|'INVESTMENT';
  @ApiProperty({ required: false }) @IsOptional() @IsDateString() targetDate?: string;
}
