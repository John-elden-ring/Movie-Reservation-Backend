import { Genre } from '@prisma/client';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
export declare class MoviesController {
    private moviesService;
    constructor(moviesService: MoviesService);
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
