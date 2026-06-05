import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
export declare class ReservationsController {
    private reservationsService;
    constructor(reservationsService: ReservationsService);
    create(userId: string, dto: CreateReservationDto): Promise<{
        data: {
            showtime: {
                movie: {
                    id: string;
                    createdAt: Date;
                    title: string;
                    description: string;
                    posterImage: string;
                    genre: import(".prisma/client").$Enums.Genre;
                    durationMinutes: number;
                    updatedAt: Date;
                };
            } & {
                id: string;
                createdAt: Date;
                startsAt: Date;
                endsAt: Date;
                roomNumber: string;
                totalSeats: number;
                movieId: string;
            };
            seat: {
                id: string;
                seatNumber: string;
                isReserved: boolean;
                showtimeId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            showtimeId: string;
            seatId: string;
            userId: string;
            status: import(".prisma/client").$Enums.ReservationStatus;
        };
        message: string;
    }>;
    findMy(userId: string): Promise<{
        data: ({
            showtime: {
                movie: {
                    id: string;
                    createdAt: Date;
                    title: string;
                    description: string;
                    posterImage: string;
                    genre: import(".prisma/client").$Enums.Genre;
                    durationMinutes: number;
                    updatedAt: Date;
                };
            } & {
                id: string;
                createdAt: Date;
                startsAt: Date;
                endsAt: Date;
                roomNumber: string;
                totalSeats: number;
                movieId: string;
            };
            seat: {
                id: string;
                seatNumber: string;
                isReserved: boolean;
                showtimeId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            showtimeId: string;
            seatId: string;
            userId: string;
            status: import(".prisma/client").$Enums.ReservationStatus;
        })[];
        total: number;
        message: string;
    }>;
    cancel(id: string, userId: string): Promise<{
        data: null;
        message: string;
    }>;
}
