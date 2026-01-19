# Portfolio System Architecture

## Overview
Production-grade portfolio website with inline editing capabilities for a Senior Software Engineer.

## Tech Stack

### Frontend
- **Framework**: Angular 18+ (Standalone Components)
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS 3+
- **State Management**: RxJS + Angular Signals
- **Animation**: Custom animation service + Tailwind transitions

### Backend
- **Framework**: NestJS
- **Authentication**: JWT (passport-jwt)
- **Database**: MongoDB (Mongoose ODM)
- **Validation**: class-validator, class-transformer

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Angular Frontend                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Portfolio  │  │     Auth     │  │  Animation   │     │
│  │   Service    │  │   Service    │  │   Service    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         │                  │                  │              │
│  ┌──────────────────────────────────────────────────┐      │
│  │           HTTP Interceptor (JWT)                  │      │
│  └──────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ REST API
                            │
┌─────────────────────────────────────────────────────────────┐
│                        NestJS Backend                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │     Auth     │  │  Portfolio   │  │     JWT      │     │
│  │   Module     │  │   Module     │  │   Strategy   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         │                  │                                 │
│  ┌──────────────────────────────────────────────────┐      │
│  │              Mongoose ODM Layer                   │      │
│  └──────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            │
┌─────────────────────────────────────────────────────────────┐
│                      MongoDB Database                        │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │    users     │  │  portfolio   │                        │
│  │ collection   │  │ collection   │                        │
│  └──────────────┘  └──────────────┘                        │
└─────────────────────────────────────────────────────────────┘
```

## Data Models

### User Model
```typescript
{
  _id: ObjectId,
  email: string,
  password: string (hashed),
  role: 'admin',
  createdAt: Date,
  updatedAt: Date
}
```

### Portfolio Model
```typescript
{
  _id: ObjectId,
  hero: {
    name: string,
    title: string,
    summary: string,
    cvUrl: string
  },
  about: {
    content: string
  },
  skills: {
    frontend: string[],
    backend: string[],
    databases: string[],
    tools: string[],
    architecture: string[]
  },
  experience: [{
    company: string,
    role: string,
    startDate: Date,
    endDate: Date | null,
    achievements: string[],
    order: number
  }],
  projects: [{
    name: string,
    description: string,
    techStack: string[],
    demoUrl: string,
    githubUrl: string,
    order: number
  }],
  education: [{
    institution: string,
    degree: string,
    field: string,
    startDate: Date,
    endDate: Date,
    order: number
  }],
  contact: {
    email: string,
    linkedin: string,
    phone: string,
    github: string
  },
  updatedAt: Date,
  updatedBy: ObjectId
}
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/profile` - Get current user profile

### Portfolio
- `GET /api/portfolio` - Get portfolio data (public)
- `PATCH /api/portfolio/hero` - Update hero section (admin)
- `PATCH /api/portfolio/about` - Update about section (admin)
- `PATCH /api/portfolio/skills` - Update skills (admin)
- `PATCH /api/portfolio/experience` - Update experience (admin)
- `PATCH /api/portfolio/projects` - Update projects (admin)
- `PATCH /api/portfolio/education` - Update education (admin)
- `PATCH /api/portfolio/contact` - Update contact (admin)

## Authentication Flow

1. User enters email/password in login modal
2. Frontend sends POST to `/api/auth/login`
3. Backend validates credentials
4. Backend returns JWT token
5. Frontend stores token in localStorage
6. HTTP Interceptor attaches token to subsequent requests
7. Backend validates token on protected routes
8. Frontend enables inline editing mode

## Inline Editing System

### Visual States
- **View Mode** (default): Clean, read-only portfolio
- **Edit Mode** (admin logged in): 
  - Hover shows subtle outline
  - Edit icon appears on hover
  - Click activates inline editor
  - Save/Cancel buttons appear

### Edit Flow
1. Admin logs in
2. `isEditMode` signal set to true
3. Directives attach hover listeners to editable sections
4. Click event creates overlay form/contenteditable
5. User edits content
6. Save button triggers PATCH request
7. Optimistic UI update
8. Success/error toast notification

## Animation System

### Core Directives
- `scrollReveal`: Intersection Observer-based reveal on scroll
- `hoverLift`: Subtle elevation on hover
- `staggerChildren`: Sequential animation for lists

### Animation Service
```typescript
@Injectable()
class AnimationService {
  fadeIn(element, duration, delay)
  slideUp(element, duration, delay)
  staggerReveal(elements, staggerDelay)
  morphHeight(element, callback)
  respectsReducedMotion(): boolean
}
```

### Timing Standards
- **Fast**: 200ms (hover feedback)
- **Normal**: 300ms (transitions)
- **Slow**: 500ms (page load, modals)
- **Easing**: cubic-bezier(0.4, 0.0, 0.2, 1)

## Security Considerations

1. **JWT Token**: HttpOnly cookie alternative (for enhanced security)
2. **Password Hashing**: bcrypt with salt rounds
3. **Input Validation**: class-validator on all DTOs
4. **CORS**: Restricted to frontend domain
5. **Rate Limiting**: Prevent brute force attacks
6. **XSS Protection**: Sanitize all user input

## Performance Optimizations

1. **Lazy Loading**: Animation logic loaded on interaction
2. **Change Detection**: OnPush strategy for all components
3. **Signals**: For reactive state management
4. **Virtual Scrolling**: For long lists (if needed)
5. **Image Optimization**: WebP format, lazy loading
6. **Bundle Splitting**: Separate admin features

## Deployment Architecture

```
Frontend (Angular): Vercel/Netlify
Backend (NestJS): Railway/Render/Fly.io
Database: MongoDB Atlas
CDN: Cloudflare (assets)
```

## Folder Structure

### Backend (NestJS)
```
backend/
├── src/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── jwt.strategy.ts
│   │   └── dto/
│   ├── portfolio/
│   │   ├── portfolio.controller.ts
│   │   ├── portfolio.service.ts
│   │   ├── portfolio.module.ts
│   │   ├── schemas/
│   │   └── dto/
│   ├── users/
│   │   ├── users.service.ts
│   │   ├── users.module.ts
│   │   └── schemas/
│   ├── app.module.ts
│   └── main.ts
├── package.json
└── tsconfig.json
```

### Frontend (Angular)
```
frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── services/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   └── models/
│   │   ├── features/
│   │   │   ├── portfolio/
│   │   │   │   ├── components/
│   │   │   │   │   ├── hero/
│   │   │   │   │   ├── about/
│   │   │   │   │   ├── skills/
│   │   │   │   │   ├── experience/
│   │   │   │   │   ├── projects/
│   │   │   │   │   ├── education/
│   │   │   │   │   └── contact/
│   │   │   │   └── portfolio.component.ts
│   │   │   └── auth/
│   │   │       └── login-modal/
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   ├── directives/
│   │   │   └── pipes/
│   │   └── app.component.ts
│   ├── styles.css
│   └── main.ts
├── package.json
└── tailwind.config.js
```

## Development Workflow

1. Backend development and testing (Postman/Insomnia)
2. Frontend component development
3. Integration testing
4. Animation polish
5. Responsive testing
6. Performance audit
7. Security audit
8. Deployment

## Success Metrics

- **Performance**: Lighthouse score > 95
- **Accessibility**: WCAG 2.1 AA compliant
- **UX**: Inline editing with <100ms response
- **Animation**: 60fps smooth animations
- **Security**: Zero security vulnerabilities
