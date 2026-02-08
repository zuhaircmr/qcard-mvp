# QCard MVP - Corporate Card Platform for Qatar

## Overview
Corporate expense management and smart card platform for Qatar market, competing with Alaan.

## Features (MVP)
- ✅ Database schema (Users, Companies, Cards, Transactions)
- ✅ Authentication system (JWT-based)
- ✅ Admin dashboard with overview stats
- ✅ Card management API
- ✅ Transaction tracking
- ✅ Real-time expense monitoring
- [ ] Receipt scanning & categorization
- [ ] Qatar-specific compliance (QAR, local regulations)
- [ ] Arabic language support
- [ ] Employee mobile app

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, TailwindCSS
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL, Prisma ORM
- **Authentication**: JWT tokens
- **Payments**: Mock card provider (integrate with real provider later)
- **Deploy**: Docker, ready for cloud deployment

## Project Structure
```
qcard-mvp/
├── frontend/          # Next.js admin dashboard
├── backend/           # Express API server
├── database/          # Prisma schema & migrations
├── docker-compose.yml # Full stack setup
└── setup.sh          # Quick setup script
```

## Quick Start

### 🚀 Demo Deployment (5 minutes)
```bash
# Deploy to cloud for demo/investor presentations
./deploy-demo.sh
# Then follow Railway deployment instructions
```
**📖 See [QUICK_DEPLOY.md](QUICK_DEPLOY.md) for full deployment guide**

### 💻 Local Development

#### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)

#### 1. Local Setup
```bash
# Make setup script executable
chmod +x setup.sh

# Run setup (builds containers, sets up database)
./setup.sh
```

### 2. Manual Setup (Alternative)
```bash
# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Start containers
docker-compose up --build -d

# Setup database
docker-compose exec backend npx prisma migrate dev --name init
docker-compose exec backend npx prisma generate
```

### 3. Access the Application
- **Frontend Dashboard**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Database**: PostgreSQL on localhost:5432

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new company
- `POST /api/auth/login` - User login

### Dashboard
- `GET /api/dashboard/overview` - Company overview stats
- `GET /api/dashboard/analytics/spending` - Spending analytics

### Cards
- `GET /api/cards` - List company cards
- `POST /api/cards` - Issue new card
- `PATCH /api/cards/:id/limits` - Update spending limits
- `PATCH /api/cards/:id/status` - Suspend/activate card

### Transactions
- `GET /api/transactions` - List transactions (paginated)
- `GET /api/transactions/:id` - Transaction details
- `PATCH /api/transactions/:id` - Update category/notes

## Development

### Backend
```bash
cd backend
npm install
npm run dev      # Development server
npm run build    # Build for production
npm start        # Production server
```

### Frontend
```bash
cd frontend
npm install
npm run dev      # Development server
npm run build    # Build for production
npm start        # Production server
```

### Database
```bash
# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev --name migration_name

# View database
npx prisma studio
```

## MVP Roadmap
1. ✅ Project setup & Docker configuration
2. ✅ Database schema (Users, Companies, Cards, Transactions)
3. ✅ Authentication system (JWT-based)
4. ✅ Admin dashboard with overview stats
5. ✅ Card management (CRUD operations)
6. ✅ Transaction tracking & categorization
7. ✅ Basic reporting & analytics
8. [ ] Receipt upload & OCR integration
9. [ ] Email notifications
10. [ ] Qatar banking integration
11. [ ] Arabic language support
12. [ ] Employee mobile app

## Next Steps for Production
1. **Card Provider Integration**: Replace mock card system with real provider (Visa/Mastercard)
2. **Qatar Banking**: Integrate with QNB, CBQ, or QIIB for local processing
3. **Compliance**: Add Qatar-specific business rules and reporting
4. **Security**: Add 2FA, audit logging, encryption at rest
5. **Mobile App**: React Native app for employees
6. **DevOps**: Production deployment on AWS/Azure with CI/CD

## Qatar Market Advantages
- **Local Focus**: Qatar-specific features vs UAE-based Alaan
- **Banking Partnerships**: Direct integration with Qatar banks
- **Arabic Support**: Native language support
- **Local Compliance**: Qatar Commercial Law compliance
- **Customer Service**: Local support team in Doha

## Contributing
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request