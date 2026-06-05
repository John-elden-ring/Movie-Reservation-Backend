import { ApiProperty } from '@nestjs/swagger';
import { Genre } from '@prisma/client';
import { IsString, IsEnum, IsInt, IsUrl, Min } from 'class-validator';

export class CreateMovieDto {
  @ApiProperty({ example: 'Inception' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'A mind-bending thriller.' })
  @IsString()
  description: string;

  @ApiProperty({ example: 'https://example.com/poster.jpg' })
  @IsString()
  posterImage: string;

  @ApiProperty({ enum: Genre })
  @IsEnum(Genre)
  genre: Genre;

  @ApiProperty({ example: 148 })
  @IsInt()
  @Min(1)
  durationMinutes: number;
}
