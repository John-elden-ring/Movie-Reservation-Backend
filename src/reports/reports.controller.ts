import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get('reservations')
  @ApiOperation({ summary: 'Get reservations report (admin only)' })
  @ApiQuery({ name: 'from', required: false, example: '2024-01-01' })
  @ApiQuery({ name: 'to', required: false, example: '2024-12-31' })
  @ApiQuery({ name: 'movieId', required: false })
  getReservations(
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('movieId') movieId?: string,
  ) {
    return this.reportsService.getReservationsReport(from, to, movieId);
  }

  @Get('revenue')
  @ApiOperation({ summary: 'Get revenue report (admin only)' })
  @ApiQuery({ name: 'from', required: false, example: '2024-01-01' })
  @ApiQuery({ name: 'to', required: false, example: '2024-12-31' })
  getRevenue(@Query('from') from?: string, @Query('to') to?: string) {
    return this.reportsService.getRevenueReport(from, to);
  }
}
