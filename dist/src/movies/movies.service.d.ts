import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Genre } from '@prisma/client';
export declare class MoviesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(genre?: Genre): Promise<{
        data: {
            id: string;
            createdAt: Date;
            title: string;
            description: string;
            posterImage: string;
            genre: import(".prisma/client").$Enums.Genre;
            durationMinutes: number;
            updatedAt: Date;
        }[];
        total: number;
        message: string;
    }>;
    findOne(id: string): Promise<{
        data: {
            showtimes: {
                id: string;
                createdAt: Date;
                startsAt: Date;
                endsAt: Date;
                roomNumber: string;
                totalSeats: number;
                movieId: string;
            }[];
        } & {
            id: string;
            createdAt: Date;
            title: string;
            description: string;
            posterImage: string;
            genre: import(".prisma/client").$Enums.Genre;
            durationMinutes: number;
            updatedAt: Date;
        };
        message: string;
    }>;
    create(dto: CreateMovieDto): Promise<{
        data: {
            id: string;
            createdAt: Date;
            title: string;
            description: string;
            posterImage: string;
            genre: import(".prisma/client").$Enums.Genre;
            durationMinutes: number;
            updatedAt: Date;
        };
        message: string;
    }>;
    update(id: string, dto: UpdateMovieDto): Promise<{
        data: {
            id: string;
            createdAt: Date;
            title: string;
            description: string;
            posterImage: string;
            genre: import(".prisma/client").$Enums.Genre;
            durationMinutes: number;
            updatedAt: Date;
        };
        message: string;
    }>;
    remove(id: string): Promise<{
        data: null;
        message: string;
    }>;
}
