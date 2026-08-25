import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { VocabularyService } from './vocabulary.service.js';
import { VocabularyController } from './vocabulary.controller.js';

@Module({
  imports: [PrismaModule],
  providers: [VocabularyService],
  controllers: [VocabularyController],
})
export class VocabularyModule {}
