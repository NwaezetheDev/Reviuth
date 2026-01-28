# Reviuth - Trust Verification Platform

A B2B trust verification platform that enables businesses to verify user trust without compromising privacy.

## Project Structure

```
reviuth/
├── frontend/           # Next.js 15 + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── app/       # Next.js App Router pages
│   │   └── components/ # React components
│   ├── public/        # Static assets
│   └── Dockerfile     # Frontend container
│
├── backend/           # Spring Boot 3 + Java 21
│   ├── src/
│   │   ├── main/java/com/reviuth/  # Java source code
│   │   └── main/resources/         # Configuration files
│   └── Dockerfile     # Backend container
│
├── env/               # Environment configuration templates
│   ├── .env.example   # Template with documentation
│   ├── .env.dev       # Development environment
│   ├── .env.test      # Test environment
│   └── .env.prod      # Production environment (placeholders)
│
├── .github/
│   └── workflows/
│       └── ci.yml     # GitHub Actions CI/CD pipeline
│
├── docker-compose.yml # Full stack orchestration
└── .gitignore         # Git ignore rules
```

## Tech Stack

### Frontend
- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion

### Backend
- **Framework:** Spring Boot 3.3
- **Language:** Java 21
- **Build Tool:** Maven
- **Database:** PostgreSQL 15
- **Cache:** Redis 7

### Infrastructure
- **Containerization:** Docker & Docker Compose
- **CI/CD:** GitHub Actions
- **Message Queue:** Kafka or RabbitMQ (placeholder)

## Getting Started

### Prerequisites
- Node.js 20+
- Java 21 (JDK)
- Maven 3.9+
- Docker & Docker Compose

### Quick Start with Docker

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/reviuth.git
   cd reviuth
   ```

2. **Copy environment file:**
   ```bash
   cp env/.env.dev .env
   ```

3. **Start all services:**
   ```bash
   docker-compose up --build
   ```

4. **Access the applications:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - Health Check: http://localhost:8080/api/health

### Local Development

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:3000

#### Backend
```bash
cd backend
./mvnw spring-boot:run
```
API available at http://localhost:8080

## Environment Variables

| Variable | Description | Service |
|----------|-------------|---------|
| `POSTGRES_USER` | PostgreSQL username | postgres |
| `POSTGRES_PASSWORD` | PostgreSQL password | postgres |
| `POSTGRES_DB` | Database name | postgres |
| `DB_URL` | JDBC connection URL | spring-app |
| `REDIS_HOST` | Redis hostname | spring-app |
| `REDIS_PORT` | Redis port | spring-app |
| `SUPABASE_URL` | Supabase project URL | both |
| `SUPABASE_PUBLIC_KEY` | Supabase anon key | next-app |
| `SUPABASE_SERVICE_KEY` | Supabase service key | spring-app |

See `env/.env.example` for complete documentation.

## CI/CD Pipeline

The GitHub Actions workflow (`ci.yml`) runs on push/PR to `main` and `develop`:

1. **Backend Job:**
   - Compiles Java code
   - Runs JUnit tests
   - Runs Checkstyle and SpotBugs
   - Packages JAR artifact

2. **Frontend Job:**
   - Installs dependencies
   - Runs ESLint
   - Type checks TypeScript
   - Builds Next.js application

3. **Docker Job (main branch only):**
   - Builds Docker images for both services

## Docker Services

| Service | Port | Description |
|---------|------|-------------|
| `next-app` | 3000 | Next.js frontend |
| `spring-app` | 8080 | Spring Boot backend |
| `postgres` | 5432 | PostgreSQL database |
| `redis` | 6379 | Redis cache |

Kafka and RabbitMQ are included as commented placeholders.

## Scripts

### Frontend
```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint check
```

### Backend
```bash
./mvnw clean compile    # Compile
./mvnw test             # Run tests
./mvnw package          # Build JAR
./mvnw spring-boot:run  # Run locally
./mvnw checkstyle:check # Code style
./mvnw spotbugs:check   # Bug detection
```

## API Endpoints

### Health & Status
- `GET /api/health` - Health check
- `GET /api/` - API info

### Trust Verification (Coming Soon)
- `POST /api/v1/events` - Submit trust event
- `GET /api/v1/trust-score/{userId}` - Get trust score
- `GET /api/v1/projects` - List projects

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software. All rights reserved.

---

Built with ❤️ by the Reviuth Team
