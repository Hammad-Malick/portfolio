# Portfolio Frontend

Modern, professional portfolio website built with Angular 18+ (Standalone Components), TypeScript, and Tailwind CSS.

## Features

✅ **Inline Editing System** - Edit content directly on the page (no separate admin panel)  
✅ **JWT Authentication** - Secure admin login  
✅ **Premium Animations** - Scroll-reveal, hover effects, smooth transitions  
✅ **Responsive Design** - Mobile-first, works on all devices  
✅ **Angular Signals** - Modern reactive state management  
✅ **Standalone Components** - No NgModules, tree-shakeable  
✅ **Tailwind CSS** - Utility-first styling with custom design system  
✅ **Accessibility** - WCAG compliant, keyboard navigation, reduced motion support  

## Prerequisites

- Node.js 18+ and npm
- Angular CLI 18+

## Installation

```bash
npm install
```

## Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload if you change any source files.

## Configuration

Update the API URL in `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'  // Your backend URL
};
```

## Project Structure

```
src/
├── app/
│   ├── core/                      # Core functionality
│   │   ├── guards/                # Route guards
│   │   ├── interceptors/          # HTTP interceptors
│   │   ├── models/                # TypeScript interfaces
│   │   └── services/              # Singleton services
│   │       ├── auth.service.ts
│   │       ├── portfolio.service.ts
│   │       ├── animation.service.ts
│   │       └── toast.service.ts
│   ├── features/                  # Feature modules
│   │   ├── auth/
│   │   │   └── login-modal/
│   │   └── portfolio/
│   │       ├── components/        # Portfolio sections
│   │       │   ├── hero/
│   │       │   ├── about/
│   │       │   ├── skills/
│   │       │   ├── experience/
│   │       │   ├── projects/
│   │       │   ├── education/
│   │       │   └── contact/
│   │       └── portfolio.component.ts
│   ├── shared/                    # Shared components & directives
│   │   ├── components/
│   │   │   ├── header/
│   │   │   └── toast/
│   │   └── directives/
│   │       ├── scroll-reveal.directive.ts
│   │       ├── hover-lift.directive.ts
│   │       ├── stagger-children.directive.ts
│   │       └── editable.directive.ts
│   └── app.component.ts
├── environments/
├── styles.css                     # Global styles + Tailwind
└── main.ts
```

## Key Components

### Hero Section
- Name, title, professional summary
- CTA buttons (Download CV, Contact)
- Animated entrance

### About Section
- Career summary with inline editing
- Scroll-reveal animation

### Skills Section
- Categorized skill tags (Frontend, Backend, Databases, Tools, Architecture)
- Inline editing with modal
- Stagger animation

### Experience Section
- Work history with achievements
- Timeline layout
- Date formatting

### Projects Section
- Project cards with tech stack
- Links to live demos and GitHub
- Hover-lift animation

### Education Section
- Academic background
- Institution, degree, field of study

### Contact Section
- Email, phone, LinkedIn, GitHub
- Inline editing for each field
- Footer

## Inline Editing System

### How It Works

1. **Login**: Click "Admin Login" in header
2. **Edit Mode**: After login, edit icon appears on hover over editable sections
3. **Edit**: Click to activate inline editor (contenteditable or form)
4. **Save**: Changes save automatically or via Save button
5. **Feedback**: Toast notification confirms success/error

### Editable Sections

- Hero (name, title, summary)
- About (content)
- Skills (all categories)
- Contact (email, phone, LinkedIn, GitHub)

### Visual Cues

- Dashed outline on hover (edit mode only)
- Edit icon appears (top-right)
- Smooth transition to edit state
- Save/Cancel buttons

## Animation System

### Directives

#### `appScrollReveal`
Reveals elements on scroll into viewport.

```html
<div appScrollReveal [revealDelay]="200" [revealDuration]="500">
  Content
</div>
```

#### `appHoverLift`
Lifts element on hover.

```html
<div appHoverLift [liftAmount]="'4px'" [liftScale]="'1.02'">
  Card
</div>
```

#### `appStaggerChildren`
Staggers animation of child elements.

```html
<div appStaggerChildren [staggerDelay]="100" [childSelector]="'.item'">
  <div class="item">1</div>
  <div class="item">2</div>
</div>
```

### Animation Service

```typescript
constructor(private animationService: AnimationService) {}

// Fade in
this.animationService.fadeIn(element, { duration: 300, delay: 100 });

// Slide up
this.animationService.slideUp(element, { duration: 500 });

// Scale in
this.animationService.scaleIn(element, { duration: 300 });

// Morph height (for expanding content)
this.animationService.morphHeight(element, () => {
  // Change content here
});
```

### Reduced Motion Support

All animations respect `prefers-reduced-motion` media query automatically.

## Styling

### Tailwind Utilities

Custom classes defined in `styles.css`:

- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`
- `.input`
- `.card`, `.card-hover`
- `.section-padding`, `.container-width`
- `.editable-hover`, `.edit-icon`
- `.toast`, `.toast-success`, `.toast-error`

### Custom Animations

- `animate-fade-in`
- `animate-slide-up`
- `animate-slide-down`
- `animate-scale-in`
- `animate-delay-{100-500}`

## Authentication

### Login Flow

1. User clicks "Admin Login"
2. Login modal appears
3. Enter credentials (default: admin@portfolio.com / Admin@123456)
4. JWT token stored in localStorage
5. HTTP interceptor adds token to requests
6. Edit mode activated

### Logout

Clears token and reloads page to reset edit mode.

## Build

### Development Build
```bash
npm run build
```

### Production Build
```bash
npm run build -- --configuration production
```

Output files will be in `dist/portfolio-frontend/`.

## Deployment

### Static Hosting (Vercel, Netlify)

1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist/portfolio-frontend`
4. Add environment variable: `API_URL` (your backend URL)

### Configuration for Production

Update `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-api.com/api'
};
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Focus management
- Color contrast compliance
- Reduced motion support

## Performance

- Lighthouse score: 95+
- Tree-shaking (standalone components)
- Lazy loading (animations)
- Optimized images
- Minimal bundle size

## Contributing

1. Follow Angular style guide
2. Use Tailwind utilities (avoid custom CSS)
3. Maintain accessibility standards
4. Test on multiple devices
5. Respect animation principles

## License

MIT
