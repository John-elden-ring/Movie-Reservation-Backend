import { ReportsService } from './reports.service';
export declare class ReportsController {
    private reportsService;
    constructor(reportsService: ReportsService);
    getReservations(from?: string, to?: string, movieId?: string): Promise<{
        data: {
            total: number;
            byMovie: any[];
            byShowtime: any[];
        };
        message: string;
    }>;
    getRevenue(from?: string, to?: string): Promise<{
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
