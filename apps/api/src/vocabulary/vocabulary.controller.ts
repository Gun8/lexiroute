import { Controller, Get, Param, Query } from '@nestjs/common';
import { VocabularyService } from './vocabulary.service.js';
import { VocabularyQueryDto } from './dto/vocabulary-query.dto.js';

@Controller('vocabulary')
export class VocabularyController {
  constructor(private readonly vocabularyService: VocabularyService) {}

  @Get()
  findAll(@Query() query: VocabularyQueryDto) {
    return this.vocabularyService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vocabularyService.findOne(id);
  }
}
