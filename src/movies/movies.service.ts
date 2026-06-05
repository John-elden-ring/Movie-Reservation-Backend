import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Genre } from '@prisma/client';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  async findAll(genre?: Genre) {
    const movies = await this.prisma.movie.findMany({
      where: genre ? { genre } : {},
      orderBy: { createdAt: 'desc' },
    });
    return { data: movies, total: movies.length, message: 'Movies fetched' };
  }

  async findOne(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: {
        showtimes: {
          where: { startsAt: { gt: new Date() } },
          orderBy: { startsAt: 'asc' },
        },
      },
    });
    if (!movie) throw new NotFoundException('Movie not found');
    return { data: movie, message: 'Movie fetched' };
  }

  async create(dto: CreateMovieDto) {
    const movie = await this.prisma.movie.create({ data: dto });
    return { data: movie, message: 'Movie created' };
  }

  async update(id: string, dto: UpdateMovieDto) {
    await this.findOne(id);
    const movie = await this.prisma.movie.update({ where: { id }, data: dto });
    return { data: movie, message: 'Movie updated' };
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.movie.delete({ where: { id } });
    return { data: null, message: 'Movie deleted' };
  }
}
