import { PrismaService } from '../prisma/prisma.service';
import { CreateShowtimeDto } from './dto/create-showtime.dto';
import { UpdateShowtimeDto } from './dto/update-showtime.dto';
export declare class ShowtimesService {
    private prisma;
    constructor(prisma: PrismaService);
    findByDate(date?: string): Promise<{
        data: {
            availableSeats: number;
            seats: undefined;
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
            id: string;
            createdAt: Date;
            startsAt: Date;
            endsAt: Date;
            roomNumber: string;
            totalSeats: number;
            movieId: string;
        }[];
        total: number;
        message: string;
    }>;
    findSeats(id: string): Promise<{
        data: {
            id: string;
            seatNumber: string;
            isReserved: boolean;
            showtimeId: string;
        }[];
        total: number;
        message: string;
    }>;
    create(dto: CreateShowtimeDto): Promise<{
        data: {
            id: string;
            createdAt: Date;
            startsAt: Date;
            endsAt: Date;
            roomNumber: string;
            totalSeats: number;
            movieId: string;
        };
        message: string;
    }>;
    update(id: string, dto: UpdateShowtimeDto): Promise<{
        data: {
            id: string;
            createdAt: Date;
            startsAt: Date;
            endsAt: Date;
            roomNumber: string;
            totalSeats: number;
            movieId: string;
        };
        message: string;
    }>;
    remove(id: string): Promise<{
        data: null;
        message: string;
    }>;
    private generateSeatNumbers;
}
