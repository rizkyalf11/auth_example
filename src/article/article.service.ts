import { Injectable } from '@nestjs/common';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ArticleService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateArticleDto, authorId: number) {
    return this.prisma.article.create({
      data: { ...dto, authorId },
    });
  }

  findAll() {
    return this.prisma.article.findMany({
      include: {
        author: { select: { name: true } }, // optional: include author detail
      },
    });
  }

  findOne(id: number) {
    return this.prisma.article.findUnique({
      where: { id },
      include: { author: true },
    });
  }

  update(id: number, dto: UpdateArticleDto) {
    return this.prisma.article.update({
      where: { id },
      data: dto,
    });
  }

  remove(id: number) {
    return this.prisma.article.delete({
      where: { id },
    });
  }
}
