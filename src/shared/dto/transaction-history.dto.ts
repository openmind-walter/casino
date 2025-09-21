import { IsOptional, IsString, IsInt, IsISO8601, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class GameTransactionDto {
  id: string;
  type: string;
  amount: string;
  balance: string;
  currency: string;
  created: string;
  playerId: string;
  playerDevice: string;
  playerGameRoundId: string;
  gameProvider: string;
  gameId: string;
  gameCategory: string;
  gameClientType: string;
  jpContribution?: string;
  jpPayout?: string;
  betId?: string;
  tableId?: string;
}

export class PaginatedGameTransactionResponse {
  totalCount: number;
  items: GameTransactionDto[];
  links?: {
    href: string;
    rel: string;
    name: string;
    method: string;
  }[];
}

export class TransactionResponse{
  balance: Number;
  referenceId?: string;

}
