import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async getReservationsReport(from?: string, to?: string, movieId?: string) {
    const where: any = { status: 'ACTIVE' };

    if (from || to) {
      where.createdAt = {};
      if (from) where.createdAt.gte = new Date(from);
      if (to) where.createdAt.lte = new Date(to);
    }

    if (movieId) {
      where.showtime = { movieId };
    }

    const reservations = await this.prisma.reservation.findMany({
      where,
      include: {
        showtime: {
          include: { movie: true, seats: true },
        },
      },
    });

    const total = reservations.length;

    // Group by movie
    const movieMap: Record<string, any> = {};
    for (const r of reservations) {
      const mid = r.showtime.movieId;
      if (!movieMap[mid]) {
        movieMap[mid] = {
          movieId: mid,
          title: r.showtime.movie.title,
          reservations: 0,
        };
      }
      movieMap[mid].reservations++;
    }

    // Occupancy per showtime
    const showtimeMap: Record<string, any> = {};
    for (const r of reservations) {
      const sid = r.showtimeId;
      if (!showtimeMap[sid]) {
        showtimeMap[sid] = {
          showtimeId: sid,
          movie: r.showtime.movie.title,
          startsAt: r.showtime.startsAt,
          totalSeats: r.showtime.totalSeats,
          reservedSeats: 0,
        };
      }
      showtimeMap[sid].reservedSeats++;
    }

    const showtimes = Object.values(showtimeMap).map((s: any) => ({
      ...s,
      occupancyRate: `${((s.reservedSeats / s.totalSeats) * 100).toFixed(1)}%`,
    }));

    return {
      data: {
        total,
        byMovie: Object.values(movieMap),
        byShowtime: showtimes,
      },
      message: 'Reservation report fetched',
    };
  }

  async getRevenueReport(from?: string, to?: string) {
    // Using $10 per seat as a flat ticket price for demo
    const TICKET_PRICE = 10;

    const where: any = { status: 'ACTIVE' };
    if (from || to) {
      where.createdAt = {};
      if (from) where.createdAt.gte = new Date(from);
      if (to) where.createdAt.lte = new Date(to);
    }

    const reservations = await this.prisma.reservation.findMany({
      where,
      include: { showtime: { include: { movie: true } } },
    });

    const movieRevenue: Record<string, any> = {};
    const dateRevenue: Record<string, number> = {};

    for (const r of reservations) {
      const mid = r.showtime.movieId;
      const dateKey = r.createdAt.toISOString().split('T')[0];

      if (!movieRevenue[mid]) {
        movieRevenue[mid] = {
          movieId: mid,
          title: r.showtime.movie.title,
          tickets: 0,
          revenue: 0,
        };
      }
      movieRevenue[mid].tickets++;
      movieRevenue[mid].revenue += TICKET_PRICE;

      dateRevenue[dateKey] = (dateRevenue[dateKey] || 0) + TICKET_PRICE;
    }

    const totalRevenue = reservations.length * TICKET_PRICE;

    return {
      data: {
        totalRevenue,
        byMovie: Object.values(movieRevenue),
        byDate: Object.entries(dateRevenue)
          .map(([date, revenue]) => ({ date, revenue }))
          .sort((a, b) => a.date.localeCompare(b.date)),
      },
      message: 'Revenue report fetched',
    };
  }
}
