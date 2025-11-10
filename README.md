# Podcast Search Application

A full-stack podcast search application built with Next.js, Fastify, Prisma, and PostgreSQL.

## Tech Stack

### Frontend
- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Library:** React 19

### Backend
- **Framework:** Fastify 5
- **Language:** TypeScript
- **ORM:** Prisma 6
- **Database:** PostgreSQL 16

## Prerequisites

Before running this project locally, make sure you have the following installed:

- **Docker** and **Docker Compose** (recommended for easiest setup)
- **Node.js** (v18 or higher) - if running without Docker
- **npm** or **yarn** - if running without Docker

## Getting Started

### Option 1: Running with Docker (Recommended)

This is the easiest way to run the entire application with all services **with hot reload enabled**.

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd thmanyah-task
   ```

2. **Start all services:**
   ```bash
   docker-compose up --build
   ```

   This will start in **development mode** with:
   - PostgreSQL database on port `5433`
   - Backend API on port `3001` (hot reload enabled)
   - Frontend application on port `3000` (hot reload enabled)

   **Hot Reload:** Changes to your code will automatically reflect in the running containers! 🔥

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Database: localhost:5433

4. **Stop all services:**
   ```bash
   docker-compose down
   ```

   To also remove volumes (database data):
   ```bash
   docker-compose down -v
   ```

#### Hot Reload Troubleshooting

If changes aren't reflecting:
1. Ensure you're running `docker-compose up` (not `docker-compose up -d`)
2. Check logs: `docker-compose logs -f frontend`
3. Restart containers: `docker-compose restart frontend backend`
4. Clear Next.js cache: `rm -rf frontend/.next && docker-compose up --build`

### Option 2: Running Locally (Without Docker)

If you prefer to run services individually:

#### 1. Set up PostgreSQL

Make sure you have PostgreSQL running locally or use Docker:

```bash
docker run --name podcast-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=podcast_search -p 5433:5432 -d postgres:16-alpine
```

#### 2. Set up Backend

```bash
cd backend

# Install dependencies
npm install

# Create a .env file
cat > .env << EOF
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/podcast_search?schema=public"
PORT=3001
NODE_ENV=development
EOF

# Generate Prisma Client
npx prisma generate

# Push database schema
npx prisma db push

# Run development server
npm run dev
```

The backend will be running at http://localhost:3001

#### 3. Set up Frontend

In a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create a .env.local file (optional)
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local

# Run development server
npm run dev
```

The frontend will be running at http://localhost:3000

## Available Scripts

### Backend

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:push` - Push schema to database
- `npm run prisma:studio` - Open Prisma Studio

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run lint` - Run ESLint

## Environment Variables

### Backend (.env)

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5433/podcast_search?schema=public
PORT=3001
NODE_ENV=development
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Database Management

### Access Prisma Studio

Prisma Studio provides a GUI to view and edit your database:

```bash
cd backend
npm run prisma:studio
```

### Reset Database

To reset the database and apply migrations:

```bash
cd backend
npx prisma db push --force-reset
```

## Project Structure

```
thmanyah-task/
├── backend/
│   ├── src/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Troubleshooting

### Port Already in Use

If you get a port conflict error:
- Change the port mapping in `docker-compose.yml`
- Or stop the service using the port

### Database Connection Issues

- Make sure PostgreSQL is running
- Check the `DATABASE_URL` in your `.env` file
- Verify the database credentials match

### Docker Build Issues

If Docker build fails, try:
```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.
