import { IsEnum, IsOptional } from 'class-validator';
import { SortOrder } from '../enums/sort-order.enum.js';

export class SortDto {
  @IsOptional()
  @IsEnum(SortOrder)
  order: SortOrder = SortOrder.DESC;
}
