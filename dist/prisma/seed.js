"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Seeding database...');
    const hashedPassword = await bcrypt.hash('Admin1234!', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@cinema.com' },
        update: {},
        create: {
            email: 'admin@cinema.com',
            password: hashedPassword,
            name: 'Admin User',
            role: 'ADMIN',
        },
    });
    console.log('Admin user created:', admin.email);
    const movie1 = await prisma.movie.upsert({
        where: { id: '00000000-0000-0000-0000-000000000001' },
        update: {},
        create: {
            id: '00000000-0000-0000-0000-000000000001',
            title: 'Inception',
            description: 'A thief who steals corporate secrets through dream-sharing technology.',
            posterImage: 'https://example.com/inception.jpg',
            genre: client_1.Genre.SCIFI,
            durationMinutes: 148,
        },
    });
    const movie2 = await prisma.movie.upsert({
        where: { id: '00000000-0000-0000-0000-000000000002' },
        update: {},
        create: {
            id: '00000000-0000-0000-0000-000000000002',
            title: 'The Dark Knight',
            description: 'Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.',
            posterImage: 'https://example.com/dark-knight.jpg',
            genre: client_1.Genre.ACTION,
            durationMinutes: 152,
        },
    });
    const movie3 = await prisma.movie.upsert({
        where: { id: '00000000-0000-0000-0000-000000000003' },
        update: {},
        create: {
            id: '00000000-0000-0000-0000-000000000003',
            title: 'The Notebook',
            description: 'A poor yet passionate young man falls in love with a rich young woman.',
            posterImage: 'https://example.com/notebook.jpg',
            genre: client_1.Genre.ROMANCE,
            durationMinutes: 123,
        },
    });
    console.log('Movies created:', movie1.title, movie2.title, movie3.title);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(14, 0, 0, 0);
    const showtime1 = await prisma.showtime.create({
        data: {
            movieId: movie1.id,
            startsAt: tomorrow,
            endsAt: new Date(tomorrow.getTime() + movie1.durationMinutes * 60 * 1000),
            roomNumber: 'A1',
            totalSeats: 10,
        },
    });
    const rows = ['A', 'B'];
    for (const row of rows) {
        for (let i = 1; i <= 5; i++) {
            await prisma.seat.create({
                data: {
                    showtimeId: showtime1.id,
                    seatNumber: `${row}${i}`,
                },
            });
        }
    }
    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    dayAfter.setHours(18, 0, 0, 0);
    const showtime2 = await prisma.showtime.create({
        data: {
            movieId: movie2.id,
            startsAt: dayAfter,
            endsAt: new Date(dayAfter.getTime() + movie2.durationMinutes * 60 * 1000),
            roomNumber: 'B2',
            totalSeats: 10,
        },
    });
    const rows2 = ['A', 'B'];
    for (const row of rows2) {
        for (let i = 1; i <= 5; i++) {
            await prisma.seat.create({
                data: {
                    showtimeId: showtime2.id,
                    seatNumber: `${row}${i}`,
                },
            });
        }
    }
    console.log('Showtimes and seats created.');
    console.log('Seeding complete!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map