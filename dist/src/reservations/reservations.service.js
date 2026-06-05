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
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ReservationsService = class ReservationsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const reservation = await this.prisma.$transaction(async (tx) => {
            const seats = await tx.$queryRaw `
        SELECT * FROM "Seat" WHERE id = ${dto.seatId} FOR UPDATE
      `;
            if (!seats.length)
                throw new common_1.NotFoundException('Seat not found');
            const seat = seats[0];
            if (seat.showtimeId !== dto.showtimeId) {
                throw new common_1.BadRequestException('Seat does not belong to this showtime');
            }
            if (seat.isReserved) {
                throw new common_1.ConflictException('Seat is already reserved');
            }
            const showtime = await tx.showtime.findUnique({
                where: { id: dto.showtimeId },
            });
            if (!showtime)
                throw new common_1.NotFoundException('Showtime not found');
            if (showtime.startsAt <= new Date()) {
                throw new common_1.BadRequestException('Cannot reserve a seat for a past showtime');
            }
            await tx.seat.update({
                where: { id: dto.seatId },
                data: { isReserved: true },
            });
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
    async findMyReservations(userId) {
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
    async cancel(id, userId) {
        const reservation = await this.prisma.reservation.findUnique({
            where: { id },
            include: { showtime: true },
        });
        if (!reservation)
            throw new common_1.NotFoundException('Reservation not found');
        if (reservation.userId !== userId)
            throw new common_1.ForbiddenException('Not your reservation');
        if (reservation.status === 'CANCELLED') {
            throw new common_1.BadRequestException('Reservation is already cancelled');
        }
        if (reservation.showtime.startsAt <= new Date()) {
            throw new common_1.BadRequestException('Cannot cancel a reservation for a past showtime');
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
};
exports.ReservationsService = ReservationsService;
exports.ReservationsService = ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReservationsService);
//# sourceMappingURL=reservations.service.js.map