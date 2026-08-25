import { IntersectionType } from '@nestjs/mapped-types';
import { IsEnum, IsOptional } from 'class-validator';
import { CefrLevel } from '../../generated/prisma/enums.js';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { SortDto } from '../../common/dto/sort.dto.js';
import { VocabularySortField } from '../enums/vocabulary-sort-field.enum.js';

export class VocabularyQueryDto extends IntersectionType(
  PaginationDto,
  SortDto,
) {
  @IsOptional()
  @IsEnum(CefrLevel)
  cefrLevel?: CefrLevel;

  @IsOptional()
  @IsEnum(VocabularySortField)
  sort: VocabularySortField = VocabularySortField.createdAt;
}
