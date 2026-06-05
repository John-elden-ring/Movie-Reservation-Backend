import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsDateString, Min } from 'class-validator';

export class CreateShowtimeDto {
  @ApiProperty()
  @IsString()
  movieId: string;

  @ApiProperty({ example: '2025-12-01T14:00:00.000Z' })
  @IsDateString()
  startsAt: string;

  @ApiProperty({ example: 'A1' })
  @IsString()
  roomNumber: string;

  @ApiProperty({ example: 50 })
  @IsInt()
  @Min(1)
  totalSeats: number;
}
