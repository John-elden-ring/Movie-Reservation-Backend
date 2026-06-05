import { PrismaService } from '../prisma/prisma.service';
export declare class ReportsService {
    private prisma;
    constructor(prisma: PrismaService);
    getReservationsReport(from?: string, to?: string, movieId?: string): Promise<{
        data: {
            total: number;
            byMovie: any[];
            byShowtime: any[];
        };
        message: string;
    }>;
    getRevenueReport(from?: string, to?: string): Promise<{
        data: {
            totalRevenue: number;
            byMovie: any[];
            byDate: {
                date: string;
                revenue: number;
            }[];
        };
        message: string;
    }>;
}
