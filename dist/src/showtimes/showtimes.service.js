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
exports.ShowtimesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ShowtimesService = class ShowtimesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findByDate(date) {
        let where = {};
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
    async findSeats(id) {
        const showtime = await this.prisma.showtime.findUnique({ where: { id } });
        if (!showtime)
            throw new common_1.NotFoundException('Showtime not found');
        const seats = await this.prisma.seat.findMany({
            where: { showtimeId: id },
            orderBy: { seatNumber: 'asc' },
        });
        return { data: seats, total: seats.length, message: 'Seats fetched' };
    }
    async create(dto) {
        const movie = await this.prisma.movie.findUnique({ where: { id: dto.movieId } });
        if (!movie)
            throw new common_1.NotFoundException('Movie not found');
        const startsAt = new Date(dto.startsAt);
        const endsAt = new Date(startsAt.getTime() + movie.durationMinutes * 60 * 1000);
        const overlap = await this.prisma.showtime.findFirst({
            where: {
                roomNumber: dto.roomNumber,
                OR: [
                    { startsAt: { lt: endsAt }, endsAt: { gt: startsAt } },
                ],
            },
        });
        if (overlap) {
            throw new common_1.ConflictException('Room already has a showtime in this time slot');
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
        const seats = this.generateSeatNumbers(dto.totalSeats);
        await this.prisma.seat.createMany({
            data: seats.map((seatNumber) => ({ showtimeId: showtime.id, seatNumber })),
        });
        return { data: showtime, message: 'Showtime created' };
    }
    async update(id, dto) {
        const showtime = await this.prisma.showtime.findUnique({ where: { id } });
        if (!showtime)
            throw new common_1.NotFoundException('Showtime not found');
        const updated = await this.prisma.showtime.update({ where: { id }, data: dto });
        return { data: updated, message: 'Showtime updated' };
    }
    async remove(id) {
        const showtime = await this.prisma.showtime.findUnique({ where: { id } });
        if (!showtime)
            throw new common_1.NotFoundException('Showtime not found');
        await this.prisma.showtime.delete({ where: { id } });
        return { data: null, message: 'Showtime deleted' };
    }
    generateSeatNumbers(total) {
        const seats = [];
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
};
exports.ShowtimesService = ShowtimesService;
exports.ShowtimesService = ShowtimesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ShowtimesService);
//# sourceMappingURL=showtimes.service.js.map