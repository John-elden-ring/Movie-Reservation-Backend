import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReservationDto } from './dto/create-reservation.dto';

@Injectable()
export class ReservationsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateReservationDto) {
    const reservation = await this.prisma.$transaction(async (tx) => {
      // Row-level lock on the seat to prevent overbooking
      const seats: any[] = await tx.$queryRaw`
        SELECT * FROM "Seat" WHERE id = ${dto.seatId} FOR UPDATE
      `;

      if (!seats.length) throw new NotFoundException('Seat not found');
      const seat = seats[0];

      if (seat.showtimeId !== dto.showtimeId) {
        throw new BadRequestException('Seat does not belong to this showtime');
      }

      if (seat.isReserved) {
        throw new ConflictException('Seat is already reserved');
      }

      // Check showtime is in the future
      const showtime = await tx.showtime.findUnique({
        where: { id: dto.showtimeId },
      });
      if (!showtime) throw new NotFoundException('Showtime not found');
      if (showtime.startsAt <= new Date()) {
        throw new BadRequestException('Cannot reserve a seat for a past showtime');
      }

      // Mark seat as reserved
      await tx.seat.update({
        where: { id: dto.seatId },
        data: { isReserved: true },
      });

      // Create reservation
      return tx.reservation.create({
        data: {
          userId,
          showtimeId: dto.showtimeId,
          seatId: dto.seatId,
        },
        include: {
          showtime: { include: { movie: true } },
          seat: true,
        },
      });
    });

    return { data: reservation, message: 'Reservation created' };
  }

  async findMyReservations(userId: string) {
    const reservations = await this.prisma.reservation.findMany({
      where: { userId },
      include: {
        showtime: { include: { movie: true } },
        seat: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return { data: reservations, total: reservations.length, message: 'Reservations fetched' };
  }

  async cancel(id: string, userId: string) {
    const reservation = await this.prisma.reservation.findUnique({
      where: { id },
      include: { showtime: true },
    });

    if (!reservation) throw new NotFoundException('Reservation not found');
    if (reservation.userId !== userId) throw new ForbiddenException('Not your reservation');
    if (reservation.status === 'CANCELLED') {
      throw new BadRequestException('Reservation is already cancelled');
    }
    if (reservation.showtime.startsAt <= new Date()) {
      throw new BadRequestException('Cannot cancel a reservation for a past showtime');
    }

    await this.prisma.$transaction([
      this.prisma.reservation.update({
        where: { id },
        data: { status: 'CANCELLED' },
      }),
      this.prisma.seat.update({
        where: { id: reservation.seatId },
        data: { isReserved: false },
      }),
    ]);

    return { data: null, message: 'Reservation cancelled' };
  }
}
