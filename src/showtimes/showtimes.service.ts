import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateShowtimeDto } from './dto/create-showtime.dto';
import { UpdateShowtimeDto } from './dto/update-showtime.dto';

@Injectable()
export class ShowtimesService {
  constructor(private prisma: PrismaService) {}

  async findByDate(date?: string) {
    let where: any = {};
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      where = { startsAt: { gte: start, lte: end } };
    }

    const showtimes = await this.prisma.showtime.findMany({
      where,
      include: {
        movie: true,
        seats: { select: { isReserved: true } },
      },
      orderBy: { startsAt: 'asc' },
    });

    const data = showtimes.map((s) => ({
      ...s,
      availableSeats: s.seats.filter((seat) => !seat.isReserved).length,
      seats: undefined,
    }));

    return { data, total: data.length, message: 'Showtimes fetched' };
  }

  async findSeats(id: string) {
    const showtime = await this.prisma.showtime.findUnique({ where: { id } });
    if (!showtime) throw new NotFoundException('Showtime not found');

    const seats = await this.prisma.seat.findMany({
      where: { showtimeId: id },
      orderBy: { seatNumber: 'asc' },
    });
    return { data: seats, total: seats.length, message: 'Seats fetched' };
  }

  async create(dto: CreateShowtimeDto) {
    const movie = await this.prisma.movie.findUnique({ where: { id: dto.movieId } });
    if (!movie) throw new NotFoundException('Movie not found');

    const startsAt = new Date(dto.startsAt);
    const endsAt = new Date(startsAt.getTime() + movie.durationMinutes * 60 * 1000);

    // Check overlapping showtimes in the same room
    const overlap = await this.prisma.showtime.findFirst({
      where: {
        roomNumber: dto.roomNumber,
        OR: [
          { startsAt: { lt: endsAt }, endsAt: { gt: startsAt } },
        ],
      },
    });
    if (overlap) {
      throw new ConflictException('Room already has a showtime in this time slot');
    }

    const showtime = await this.prisma.showtime.create({
      data: {
        movieId: dto.movieId,
        startsAt,
        endsAt,
        roomNumber: dto.roomNumber,
        totalSeats: dto.totalSeats,
      },
    });

    // Auto-generate seats (A1, A2... B1, B2... etc.)
    const seats = this.generateSeatNumbers(dto.totalSeats);
    await this.prisma.seat.createMany({
      data: seats.map((seatNumber) => ({ showtimeId: showtime.id, seatNumber })),
    });

    return { data: showtime, message: 'Showtime created' };
  }

  async update(id: string, dto: UpdateShowtimeDto) {
    const showtime = await this.prisma.showtime.findUnique({ where: { id } });
    if (!showtime) throw new NotFoundException('Showtime not found');

    const updated = await this.prisma.showtime.update({ where: { id }, data: dto });
    return { data: updated, message: 'Showtime updated' };
  }

  async remove(id: string) {
    const showtime = await this.prisma.showtime.findUnique({ where: { id } });
    if (!showtime) throw new NotFoundException('Showtime not found');

    await this.prisma.showtime.delete({ where: { id } });
    return { data: null, message: 'Showtime deleted' };
  }

  private generateSeatNumbers(total: number): string[] {
    const seats: string[] = [];
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let row = 0;
    let col = 1;
    const seatsPerRow = 10;

    for (let i = 0; i < total; i++) {
      seats.push(`${letters[row]}${col}`);
      col++;
      if (col > seatsPerRow) {
        col = 1;
        row++;
      }
    }
    return seats;
  }
}
