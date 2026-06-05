import { Genre } from '@prisma/client';
export declare class CreateMovieDto {
    title: string;
    description: string;
    posterImage: string;
    genre: Genre;
    durationMinutes: number;
}
