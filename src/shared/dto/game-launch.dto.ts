import {
  IsString,
  IsNotEmpty,
  IsIn,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class LaunchGameDto {
  @IsString({ message: 'playerId must be a string' })
  @IsNotEmpty({ message: 'playerId is required' })
  playerId: string;

  @IsString({ message: 'displayName must be a string' })
  @IsNotEmpty({ message: 'displayName is required' })
  displayName: string;

  @IsString({ message: 'currency must be a string' })
  @IsNotEmpty({ message: 'currency is required' })
  currency: string;

  @IsString({ message: 'country must be a string' })
  @IsNotEmpty({ message: 'country is required' })
  country: string;

  @IsString({ message: 'lang must be a string' })
  @IsNotEmpty({ message: 'lang is required' })
  lang: string;

  @IsIn(['real', 'demo'], { message: 'mode must be either real or demo' })
  mode: 'real' | 'demo';

  @IsIn(['mobile', 'desktop'], { message: 'device must be either mobile or desktop' })
  device: 'mobile' | 'desktop';

  @IsString({ message: 'returnUrl must be a string' })
  @IsNotEmpty({ message: 'returnUrl is required' })
  returnUrl: string;

  @IsOptional()
  @IsString({ message: 'walletSessionId must be a string' })
  walletSessionId?: string;

  @IsOptional()
  @IsString({ message: 'gender must be a string' })
  gender?: string;

  @IsOptional()
  @IsDateString({}, { message: 'birthDate must be a valid ISO date string' })
  birthDate?: string;

  @IsOptional()
  @IsString({ message: 'walletCurrency must be a string' })
  walletCurrency?: string;
}
