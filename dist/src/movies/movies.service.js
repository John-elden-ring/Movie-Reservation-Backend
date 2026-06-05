"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoviesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MoviesService = class MoviesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(genre) {
        const movies = await this.prisma.movie.findMany({
            where: genre ? { genre } : {},
            orderBy: { createdAt: 'desc' },
        });
        return { data: movies, total: movies.length, message: 'Movies fetched' };
    }
    async findOne(id) {
        const movie = await this.prisma.movie.findUnique({
            where: { id },
            include: {
                showtimes: {
                    where: { startsAt: { gt: new Date() } },
                    orderBy: { startsAt: 'asc' },
                },
            },
        });
        if (!movie)
            throw new common_1.NotFoundException('Movie not found');
        return { data: movie, message: 'Movie fetched' };
    }
    async create(dto) {
        const movie = await this.prisma.movie.create({ data: dto });
        return { data: movie, message: 'Movie created' };
    }
    async update(id, dto) {
        await this.findOne(id);
        const movie = await this.prisma.movie.update({ where: { id }, data: dto });
        return { data: movie, message: 'Movie updated' };
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.movie.delete({ where: { id } });
        return { data: null, message: 'Movie deleted' };
    }
};
exports.MoviesService = MoviesService;
exports.MoviesService = MoviesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MoviesService);
//# sourceMappingURL=movies.service.js.map