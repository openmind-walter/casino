import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsObject,
  IsBoolean,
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

class JpContributionDto {
  @IsNotEmpty()
  @IsString()
  id: string;

  @IsNotEmpty()
  @IsNumber()
  amount: number;

  @IsNotEmpty()
  @IsNumber()
  balance: number;
}

export class TransactionRequestDto {
  @IsNotEmpty()
  @IsString()
  txnType: string; // CREDIT / DEBIT

  @IsNotEmpty()
  @IsString()
  txnId: string;

  @IsOptional()
  @IsString()
  betId?: string;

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
  @IsNumber()
  jpPayout?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => ConversionRateDto)
  conversionRate?: ConversionRateDto;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => JpContributionDto)
  jpContributions?: JpContributionDto[];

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
