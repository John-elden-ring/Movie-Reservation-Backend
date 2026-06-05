"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ReportsService = class ReportsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getReservationsReport(from, to, movieId) {
        const where = { status: 'ACTIVE' };
        if (from || to) {
            where.createdAt = {};
            if (from)
                where.createdAt.gte = new Date(from);
            if (to)
                where.createdAt.lte = new Date(to);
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
        const movieMap = {};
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
        const showtimeMap = {};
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
        const showtimes = Object.values(showtimeMap).map((s) => ({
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
    async getRevenueReport(from, to) {
        const TICKET_PRICE = 10;
        const where = { status: 'ACTIVE' };
        if (from || to) {
            where.createdAt = {};
            if (from)
                where.createdAt.gte = new Date(from);
            if (to)
                where.createdAt.lte = new Date(to);
        }
        const reservations = await this.prisma.reservation.findMany({
            where,
            include: { showtime: { include: { movie: true } } },
        });
        const movieRevenue = {};
        const dateRevenue = {};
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
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReportsService);
//# sourceMappingURL=reports.service.js.map