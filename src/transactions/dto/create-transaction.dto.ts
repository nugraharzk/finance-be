
import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsOptional, IsInt, IsDateString, IsString, MaxLength } from 'class-validator';

export class CreateTransactionDto {
  @ApiProperty() @IsUUID() accountId!: string;
  @ApiProperty({ required: false }) @IsOptional() @IsUUID() categoryId?: string;
  @ApiProperty() @IsInt() amountMinor!: number;
  @ApiProperty() @IsDateString() trxDate!: string;
  @ApiProperty({ required: false, maxLength: 200 }) @IsOptional() @IsString() @MaxLength(200) note?: string;
}
