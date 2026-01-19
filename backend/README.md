# Portfolio Backend API

Production-grade NestJS backend for the portfolio website with JWT authentication and MongoDB.

## Features

- ✅ JWT Authentication
- ✅ Role-based Access Control (Admin only)
- ✅ MongoDB with Mongoose ODM
- ✅ RESTful API Design
- ✅ Input Validation
- ✅ CORS Configuration
- ✅ Auto-generated Default Admin & Portfolio

## Prerequisites

- Node.js 18+ 
- MongoDB Atlas account or local MongoDB
- npm or yarn

## Installation

```bash
npm install
```

## Configuration

1. Copy `env.example` to `.env`:
```bash
cp env.example .env
```

2. Update the `.env` file with your configuration:
```env
MONGODB_URI=mongodb+srv://hammadmalick:<db_password>@personal.rbxrw3k.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Personal
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=7d
PORT=3000
FRONTEND_URL=http://localhost:4200
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=Admin@123456
```

**Important:** Replace `<db_password>` with your actual MongoDB password.

## Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000/api`

## Default Admin Credentials

On first run, a default admin user is created:
- **Email:** admin@portfolio.com (or value from ADMIN_EMAIL)
- **Password:** Admin@123456 (or value from ADMIN_PASSWORD)

**⚠️ Change these credentials in production!**

## API Endpoints

### Authentication

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@portfolio.com",
  "password": "Admin@123456"
}

Response:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "email": "admin@portfolio.com",
    "role": "admin"
  }
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <access_token>

Response:
{
  "id": "...",
  "email": "admin@portfolio.com",
  "role": "admin"
}
```

### Portfolio (Public)

#### Get Portfolio
```http
GET /api/portfolio

Response:
{
  "hero": { "name": "...", "title": "...", ... },
  "about": { "content": "..." },
  "skills": { "frontend": [...], "backend": [...], ... },
  "experience": [...],
  "projects": [...],
  "education": [...],
  "contact": { "email": "...", ... }
}
```

### Portfolio (Admin Only)

All update endpoints require JWT authentication with admin role:
```http
Authorization: Bearer <access_token>
```

#### Update Hero
```http
PATCH /api/portfolio/hero
Content-Type: application/json

{
  "name": "Hammad Malick",
  "title": "Senior Software Engineer",
  "summary": "...",
  "cvUrl": "https://..."
}
```

#### Update About
```http
PATCH /api/portfolio/about
Content-Type: application/json

{
  "content": "Updated about content..."
}
```

#### Update Skills
```http
PATCH /api/portfolio/skills
Content-Type: application/json

{
  "frontend": ["Angular", "React", "TypeScript"],
  "backend": ["NestJS", "Node.js"],
  "databases": ["MongoDB", "PostgreSQL"],
  "tools": ["Git", "Docker"],
  "architecture": ["Microservices", "RESTful APIs"]
}
```

#### Update Experience
```http
PATCH /api/portfolio/experience
Content-Type: application/json

{
  "experience": [
    {
      "company": "Tech Company",
      "role": "Senior Software Engineer",
      "startDate": "2020-01-01",
      "endDate": null,
      "achievements": ["Achievement 1", "Achievement 2"],
      "order": 1
    }
  ]
}
```

#### Update Projects
```http
PATCH /api/portfolio/projects
Content-Type: application/json

{
  "projects": [
    {
      "name": "Project Name",
      "description": "Project description",
      "techStack": ["Angular", "NestJS"],
      "demoUrl": "https://...",
      "githubUrl": "https://...",
      "order": 1
    }
  ]
}
```

#### Update Education
```http
PATCH /api/portfolio/education
Content-Type: application/json

{
  "education": [
    {
      "institution": "University Name",
      "degree": "Bachelor of Science",
      "field": "Computer Science",
      "startDate": "2015-09-01",
      "endDate": "2019-06-01",
      "order": 1
    }
  ]
}
```

#### Update Contact
```http
PATCH /api/portfolio/contact
Content-Type: application/json

{
  "email": "contact@example.com",
  "linkedin": "https://linkedin.com/in/profile",
  "phone": "+1 234 567 8900",
  "github": "https://github.com/username"
}
```

## Project Structure

```
backend/
├── src/
│   ├── auth/                 # Authentication module
│   │   ├── decorators/       # Custom decorators (Roles)
│   │   ├── dto/              # Data Transfer Objects
│   │   ├── guards/           # Auth guards (JWT, Roles)
│   │   ├── strategies/       # Passport strategies
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── portfolio/            # Portfolio module
│   │   ├── dto/              # DTOs for each section
│   │   ├── schemas/          # MongoDB schemas
│   │   ├── portfolio.controller.ts
│   │   ├── portfolio.service.ts
│   │   └── portfolio.module.ts
│   ├── users/                # Users module
│   │   ├── schemas/          # User schema
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── app.module.ts         # Root module
│   └── main.ts               # Entry point
├── package.json
├── tsconfig.json
└── nest-cli.json
```

## Security Features

- **Password Hashing:** bcrypt with 10 salt rounds
- **JWT Tokens:** Signed with secret key
- **Role-based Access:** Admin-only protected routes
- **Input Validation:** class-validator on all DTOs
- **CORS:** Restricted to frontend URL
- **Password Exclusion:** Passwords never returned in responses

## Deployment

### Environment Variables for Production

Ensure all sensitive data is properly secured:
- Use strong `JWT_SECRET` (min 32 characters)
- Use strong admin password
- Whitelist specific frontend URL in CORS
- Use MongoDB connection string with authentication

### Deployment Platforms

- **Railway:** `railway up`
- **Render:** Connect Git repository
- **Fly.io:** `fly deploy`
- **Heroku:** `git push heroku main`

## Testing

Test the API using:
- Postman
- Insomnia
- Thunder Client (VS Code)
- curl

Example curl request:
```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@portfolio.com","password":"Admin@123456"}'

# Get portfolio
curl http://localhost:3000/api/portfolio
```

## Support

For issues or questions, contact the development team.
