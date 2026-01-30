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

## Authentication & Authorization

Reviuth uses **Supabase Auth** for authentication and implements **Role-Based Access Control (RBAC)**.

### Authentication Flow

1. **Sign Up/Sign In**: Users authenticate via Supabase (email/password, OAuth, or magic link)
2. **JWT Token**: Supabase issues a JWT token upon successful authentication
3. **API Requests**: Frontend includes the JWT in the `Authorization: Bearer <token>` header
4. **Token Validation**: Backend validates the JWT using Supabase's JWKS endpoint
5. **Role Authorization**: Backend checks user roles from the database for protected endpoints

### User Roles

| Role | Level | Permissions |
|------|-------|-------------|
| `OWNER` | 4 | Full access, billing, delete projects |
| `ADMIN` | 3 | Manage team, create/rotate API keys |
| `DEVELOPER` | 2 | View data, manage integrations |
| `VIEWER` | 1 | Read-only dashboard access |

Roles are hierarchical: higher roles inherit permissions of lower roles.

### Setting Up Supabase Auth

1. **Create a Supabase Project** at [supabase.com](https://supabase.com)

2. **Enable Auth Providers** in the Supabase dashboard:
   - Email/Password
   - Google OAuth
   - GitHub OAuth

3. **Get API Keys** from Project Settings > API:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public anon key (safe for client)
   - `SUPABASE_SERVICE_ROLE_KEY`: Service role key (backend only, never expose!)
   - `SUPABASE_JWT_SECRET`: JWT secret for token verification

4. **Create the `user_roles` Table** in Supabase SQL Editor:
   ```sql
   CREATE TABLE user_roles (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
     role TEXT NOT NULL CHECK (role IN ('OWNER', 'ADMIN', 'DEVELOPER', 'VIEWER')),
     created_at TIMESTAMPTZ DEFAULT NOW(),
     updated_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Enable RLS
   ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

   -- Allow users to read their own role
   CREATE POLICY "Users can view own role" ON user_roles
     FOR SELECT USING (auth.uid() = user_id);

   -- Only allow service role to modify roles
   CREATE POLICY "Service role manages roles" ON user_roles
     FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');
   ```

5. **Update Environment Files** with your Supabase credentials (see `env/.env.example`)

### Protected Routes

**Frontend (Next.js Middleware):**
- `/dashboard/*` - Requires authentication

**Backend (Spring Security):**
- `GET /api/v1/users/me` - Any authenticated user
- `GET /api/v1/users/{id}/role` - ADMIN or higher
- `PUT /api/v1/users/{id}/role` - OWNER only
- `GET /api/v1/keys` - DEVELOPER or higher
- `POST /api/v1/keys` - ADMIN or higher
- `DELETE /api/v1/keys/{id}` - OWNER only

### Security Notes

- **Never commit secrets**: Use environment variables or a secrets manager
- **HTTP-only cookies**: Session tokens are stored in secure HTTP-only cookies
- **CSRF protection**: Forms include CSRF tokens for protection
- **Input validation**: All inputs are sanitized to prevent injection attacks
- **RLS policies**: Database-level security via Supabase Row Level Security

## API Endpoints

### Health & Status
- `GET /api/health` - Health check (public)
- `GET /api/` - API info (public)

### Users (Protected)
- `GET /api/v1/users/me` - Get current user profile
- `GET /api/v1/users/{id}/role` - Get user's role (ADMIN+)
- `PUT /api/v1/users/{id}/role` - Update user's role (OWNER)

### API Keys (Protected)
- `GET /api/v1/keys` - List API keys (DEVELOPER+)
- `POST /api/v1/keys` - Create API key (ADMIN+)
- `POST /api/v1/keys/{id}/rotate` - Rotate API key (ADMIN+)
- `DELETE /api/v1/keys/{id}` - Delete API key (OWNER)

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
