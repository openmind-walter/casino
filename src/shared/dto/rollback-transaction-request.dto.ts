import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsObject,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class ConversionRateDto {
  @IsNotEmpty()
  @IsString()
  pair: string;

  @IsNotEmpty()
  @IsNumber()
  rate: number;
}

export class RollbackRequestDto {
  @IsNotEmpty()
  @IsString()
  betId: string;

  @IsNotEmpty()
  @IsString()
  txnId: string;

  @IsNotEmpty()
  @IsString()
  playerId: string;

  @IsNotEmpty()
  @IsString()
  roundId: string;

  @IsNotEmpty()
  @IsNumber()
  amount: number;

  @IsNotEmpty()
  @IsString()
  currency: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => ConversionRateDto)
  conversionRate?: ConversionRateDto;

  @IsNotEmpty()
  @IsString()
  gameId: string;

  @IsOptional()
  @IsString()
  device?: string;

  @IsOptional()
  @IsString()
  clientType?: string;

  @IsOptional()
  @IsString()
  clientRoundId?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsNotEmpty()
  @IsString()
  created: string; // ISO datetime

  @IsNotEmpty()
  @IsBoolean()
  completed: boolean;

  @IsOptional()
  @IsString()
  tableId?: string;
}
