import { OmitType, PartialType } from '@nestjs/mapped-types';
import { IsInt, IsString } from 'class-validator';

export class ArticleDto {
  @IsString()
  content: string;

  @IsInt()
  authorId: number;
}

export class CreateArticleDto extends OmitType(ArticleDto, ['authorId']) {}
export class UpdateArticleDto extends PartialType(
  OmitType(ArticleDto, ['authorId']),
) {}
