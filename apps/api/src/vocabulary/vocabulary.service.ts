import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { getSkip } from '../common/utils/pagination.util.js';
import { VocabularyQueryDto } from './dto/vocabulary-query.dto.js';

@Injectable()
export class VocabularyService {
  constructor(private readonly prisma: PrismaService) {}
  async findAll(query: VocabularyQueryDto) {
    const { cefrLevel, limit, order, page, sort } = query;

    const where = {
      cefrLevel,
    };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.wordSense.findMany({
        where,
        take: limit,
        skip: getSkip(limit, page),
        orderBy: {
          [sort]: order,
        },
        select: {
          id: true,
          senseKey: true,
          cefrLevel: true,
          definition: true,
          exampleSentence: true,
          word: {
            select: {
              text: true,
            },
          },
        },
      }),
      this.prisma.wordSense.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  async findOne(id: string) {
    const wordSense = await this.prisma.wordSense.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        senseKey: true,
        cefrLevel: true,
        definition: true,
        exampleSentence: true,
        word: {
          select: {
            text: true,
          },
        },
      },
    });

    if (!wordSense) {
      throw new NotFoundException('Vocabulary item not found');
    }

    return wordSense;
  }
}
