import {
  Controller, Get, Post, Delete,
  Param, Body, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Reservations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reservations')
export class ReservationsController {
  constructor(private reservationsService: ReservationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a reservation (authenticated users)' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateReservationDto) {
    return this.reservationsService.create(userId, dto);
  }

  @Get('my')
  @ApiOperation({ summary: 'Get my reservations' })
  findMy(@CurrentUser('id') userId: string) {
    return this.reservationsService.findMyReservations(userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Cancel a reservation' })
  cancel(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.reservationsService.cancel(id, userId);
  }
}
