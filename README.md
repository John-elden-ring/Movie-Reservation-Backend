# Movie Reservation API

A complete REST API for a movie reservation service built with NestJS, PostgreSQL, and Prisma.

## Tech Stack

- **NestJS** + TypeScript
- **PostgreSQL** + Prisma ORM
- **JWT** authentication (access + refresh tokens)
- **Docker** + Docker Compose
- **Swagger** API documentation

## Quick Start

### 1. Clone and install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` with your values.

### 3. Start the database

```bash
docker compose up -d postgres
```

### 4. Run migrations

```bash
npx prisma migrate dev
```

### 5. Seed the database

```bash
npm run prisma:seed
```

This creates:
- Admin user: `admin@cinema.com` / `Admin1234!`
- 3 sample movies
- 2 sample showtimes with seats

### 6. Start the app

```bash
npm run start:dev
```

- API: http://localhost:3000
- Swagger: http://localhost:3000/api

---

## Running with Docker (full stack)

```bash
docker compose up --build
```

---

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:postgres@localhost:5432/movie_reservation` |
| `JWT_SECRET` | Secret for access tokens | - |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens | - |
| `JWT_EXPIRES_IN` | Access token expiry | `15m` |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry | `7d` |
| `PORT` | App port | `3000` |

---

## API Endpoints

### Auth
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register new user |
| POST | `/auth/login` | Public | Login |
| POST | `/auth/refresh` | Refresh token | Get new access token |
| GET | `/auth/me` | JWT | Get current user |

### Movies
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/movies` | Public | List movies (filter: `?genre=ACTION`) |
| GET | `/movies/:id` | Public | Get movie + upcoming showtimes |
| POST | `/movies` | Admin | Create movie |
| PATCH | `/movies/:id` | Admin | Update movie |
| DELETE | `/movies/:id` | Admin | Delete movie |

### Showtimes
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/showtimes` | Public | List showtimes (filter: `?date=2024-01-15`) |
| GET | `/showtimes/:id/seats` | Public | Get seats with reservation status |
| POST | `/showtimes` | Admin | Create showtime |
| PATCH | `/showtimes/:id` | Admin | Update showtime |
| DELETE | `/showtimes/:id` | Admin | Delete showtime |

### Reservations
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/reservations` | JWT | Create reservation |
| GET | `/reservations/my` | JWT | Get my reservations |
| DELETE | `/reservations/:id` | JWT | Cancel reservation |

### Users
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/users` | Admin | List all users |
| PATCH | `/users/:id/promote` | Admin | Promote user to admin |

### Reports
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/reports/reservations` | Admin | Reservation stats |
| GET | `/reports/revenue` | Admin | Revenue report |

---

## Example API Calls

### Register
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@cinema.com","password":"Admin1234!"}'
```

### Create a reservation
```bash
curl -X POST http://localhost:3000/reservations \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{"showtimeId":"<showtime_id>","seatId":"<seat_id>"}'
```


