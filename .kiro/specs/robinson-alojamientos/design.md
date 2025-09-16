# Documento de Diseño - Robinson Alojamientos

## Visión General

Robinson Alojamientos es una plataforma web completa para la gestión de alojamientos de departamentos en Ushuaia. El sistema está diseñado para ser escalable, seguro y fácil de mantener, siguiendo las mejores prácticas de desarrollo moderno.

### Objetivos del Diseño

- **Escalabilidad**: Soportar crecimiento de usuarios y reservas sin degradación de performance
- **Seguridad**: Proteger datos sensibles de huéspedes y transacciones financieras
- **Usabilidad**: Interfaz intuitiva tanto para huéspedes como administradores
- **Mantenibilidad**: Código limpio y bien estructurado para facilitar actualizaciones
- **Performance**: Tiempos de carga rápidos y experiencia fluida
- **SEO**: Optimización para motores de búsqueda y visibilidad online

## Arquitectura del Sistema

### Stack Tecnológico Principal

**Frontend:**
- Next.js 14 con App Router para renderizado híbrido (SSR/SSG/CSR)
- TypeScript para tipado estático y mejor mantenibilidad
- Tailwind CSS para diseño responsive y consistente
- shadcn/ui para componentes de interfaz reutilizables

**Backend:**
- Next.js API Routes para endpoints RESTful
- Prisma ORM para manejo de base de datos
- Supabase/PostgreSQL como base de datos principal
- Redis para cache y optimización de consultas

**Infraestructura:**
- Vercel para deployment y hosting
- Supabase para base de datos y autenticación
- AWS S3/Cloudinary para almacenamiento de imágenes
- Sentry para monitorización de errores

### Arquitectura de Capas

```
┌─────────────────────────────────────────┐
│              Frontend (Next.js)          │
│  ┌─────────────┐ ┌─────────────────────┐ │
│  │   Pages     │ │    Components       │ │
│  │             │ │                     │ │
│  │ - Home      │ │ - ApartmentCard     │ │
│  │ - Catalog   │ │ - BookingForm       │ │
│  │ - Details   │ │ - PaymentFlow       │ │
│  │ - Admin     │ │ - ReviewSystem      │ │
│  └─────────────┘ └─────────────────────┘ │
└─────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────┐
│           API Layer (Next.js)           │
│  ┌─────────────┐ ┌─────────────────────┐ │
│  │  Routes     │ │    Middleware       │ │
│  │             │ │                     │ │
│  │ - /api/     │ │ - Authentication    │ │
│  │   apartments│ │ - Authorization     │ │
│  │ - /api/     │ │ - Rate Limiting     │ │
│  │   bookings  │ │ - Error Handling    │ │
│  │ - /api/     │ │ - Logging           │ │
│  │   payments  │ │ - Validation        │ │
│  └─────────────┘ └─────────────────────┘ │
└─────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────┐
│          Business Logic Layer           │
│  ┌─────────────┐ ┌─────────────────────┐ │
│  │  Services   │ │      Hooks          │ │
│  │             │ │                     │ │
│  │ - Booking   │ │ - useApartments     │ │
│  │ - Payment   │ │ - useBookings       │ │
│  │ - Email     │ │ - usePayments       │ │
│  │ - Calendar  │ │ - useReviews        │ │
│  └─────────────┘ └─────────────────────┘ │
└─────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────┐
│            Data Layer                   │
│  ┌─────────────┐ ┌─────────────────────┐ │
│  │   Prisma    │ │      Cache          │ │
│  │    ORM      │ │                     │ │
│  │             │ │ - Redis             │ │
│  │ - Models    │ │ - Availability      │ │
│  │ - Queries   │ │ - Catalog           │ │
│  │ - Migrations│ │ - User Sessions     │ │
│  └─────────────┘ └─────────────────────┘ │
└─────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────┐
│         Database (PostgreSQL)           │
│                                         │
│  Tables: Apartments, Reservations,      │
│  Payments, Reviews, Users, Promotions,  │
│  Complaints, IntegrationSettings        │
└─────────────────────────────────────────┘
```

## Componentes y Interfaces

### Componentes Frontend Principales

#### 1. Layout Components
- **Header**: Navegación principal con logo, menú y selector de idioma
- **Footer**: Información de contacto, redes sociales y enlaces legales
- **Sidebar**: Navegación administrativa para el backoffice

#### 2. Feature Components
- **ApartmentCard**: Tarjeta de departamento con imagen, precio y calificación
- **ApartmentGallery**: Galería de imágenes con navegación
- **BookingCalendar**: Calendario de disponibilidad interactivo
- **BookingForm**: Formulario de reserva con validación
- **PaymentFlow**: Proceso de pago integrado con MercadoPago/Stripe
- **ReviewCard**: Tarjeta de reseña con calificación y comentario
- **ComplaintForm**: Formulario de reclamos y quejas

#### 3. Admin Components
- **Dashboard**: Panel principal con métricas y estadísticas
- **DataTable**: Tabla reutilizable para listados administrativos
- **ReservationManager**: Gestión de reservas con cambio de estados
- **ReportCharts**: Gráficos de ocupación e ingresos
- **PromotionManager**: Creación y gestión de promociones

### Interfaces de API

#### Endpoints Principales

```typescript
// Apartamentos
GET    /api/apartments           // Lista de apartamentos
GET    /api/apartments/[id]      // Detalle de apartamento
POST   /api/apartments           // Crear apartamento (admin)
PUT    /api/apartments/[id]      // Actualizar apartamento (admin)

// Reservas
GET    /api/reservations         // Lista de reservas
POST   /api/reservations         // Crear reserva
PUT    /api/reservations/[id]    // Actualizar estado de reserva
GET    /api/availability/[id]    // Disponibilidad de apartamento

// Pagos
POST   /api/payments/create      // Crear preferencia de pago
POST   /api/payments/webhook     // Webhook de confirmación
GET    /api/payments/[id]        // Estado del pago

// Reseñas
GET    /api/reviews              // Lista de reseñas
POST   /api/reviews              // Crear reseña
PUT    /api/reviews/[id]         // Aprobar/rechazar reseña

// Promociones
GET    /api/promotions           // Lista de promociones
POST   /api/promotions/validate  // Validar código promocional
POST   /api/promotions           // Crear promoción (admin)

// Reportes
GET    /api/reports/occupancy    // Reporte de ocupación
GET    /api/reports/revenue      // Reporte de ingresos
GET    /api/reports/export       // Exportar reportes
```

## Modelos de Datos

### Esquema de Base de Datos Principal

```prisma
model Apartment {
  id          String   @id @default(cuid())
  name        String
  description String
  basePrice   Float
  capacity    Int
  images      String[]
  amenities   String[]
  slug        String   @unique
  isActive    Boolean  @default(true)
  icalUrl     String?  // Para sincronización externa
  
  reservations Reservation[]
  reviews      Review[]
  translations ApartmentTranslation[]
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Reservation {
  id          String            @id @default(cuid())
  apartmentId String
  apartment   Apartment         @relation(fields: [apartmentId], references: [id])
  
  startDate   DateTime
  endDate     DateTime
  status      ReservationStatus @default(PENDING)
  
  guestName   String
  guestEmail  String
  guestPhone  String
  guestCount  Int
  
  totalAmount Float
  
  payment     Payment?
  review      Review?
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Payment {
  id            String        @id @default(cuid())
  reservationId String        @unique
  reservation   Reservation   @relation(fields: [reservationId], references: [id])
  
  amount        Float
  method        String        // mercadopago, stripe
  status        PaymentStatus @default(PENDING)
  externalId    String?       // ID del proveedor de pago
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Review {
  id            String       @id @default(cuid())
  reservationId String       @unique
  reservation   Reservation  @relation(fields: [reservationId], references: [id])
  
  rating        Int          // 1-5
  title         String?
  comment       String?
  status        ReviewStatus @default(PENDING)
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Promotion {
  id          String   @id @default(cuid())
  code        String   @unique
  description String?
  discountPct Float?   // Porcentaje de descuento
  discountAmt Float?   // Monto fijo de descuento
  validFrom   DateTime
  validTo     DateTime
  maxUses     Int?
  usedCount   Int      @default(0)
  isActive    Boolean  @default(true)
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum ReservationStatus {
  PENDING
  CONFIRMED
  CANCELLED
  COMPLETED
}

enum PaymentStatus {
  PENDING
  APPROVED
  REJECTED
  REFUNDED
}

enum ReviewStatus {
  PENDING
  APPROVED
  REJECTED
}
```

## Manejo de Errores

### Estrategia de Error Handling

#### Frontend
- **Error Boundaries**: Captura de errores de React con componentes de fallback
- **Toast Notifications**: Mensajes de error user-friendly
- **Form Validation**: Validación en tiempo real con mensajes claros
- **Loading States**: Indicadores de carga para operaciones asíncronas

#### Backend
- **HTTP Status Codes**: Uso consistente de códigos de estado HTTP
- **Error Middleware**: Middleware centralizado para manejo de errores
- **Logging**: Registro detallado de errores con Sentry
- **Graceful Degradation**: Fallbacks para servicios externos

#### Tipos de Error Comunes

```typescript
interface ApiError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
}

// Ejemplos de códigos de error
const ErrorCodes = {
  APARTMENT_NOT_FOUND: 'APARTMENT_NOT_FOUND',
  DATES_NOT_AVAILABLE: 'DATES_NOT_AVAILABLE',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  INVALID_PROMOTION_CODE: 'INVALID_PROMOTION_CODE',
  UNAUTHORIZED_ACCESS: 'UNAUTHORIZED_ACCESS',
  VALIDATION_ERROR: 'VALIDATION_ERROR'
};
```

## Estrategia de Testing

### Niveles de Testing

#### 1. Unit Tests
- **Hooks personalizados**: Testing de lógica de negocio
- **Utility functions**: Funciones de validación y formateo
- **API endpoints**: Testing de rutas individuales
- **Components**: Testing de componentes aislados

#### 2. Integration Tests
- **API flows**: Testing de flujos completos de reserva y pago
- **Database operations**: Testing de operaciones CRUD
- **External integrations**: Testing de integraciones con servicios externos

#### 3. E2E Tests
- **User journeys**: Flujos completos de usuario desde búsqueda hasta reserva
- **Admin workflows**: Gestión de reservas y configuraciones
- **Payment flows**: Proceso completo de pago

### Herramientas de Testing

```typescript
// Jest para unit tests
describe('useBooking hook', () => {
  it('should validate availability before booking', () => {
    // Test implementation
  });
});

// Cypress para E2E tests
describe('Booking Flow', () => {
  it('should complete a full booking process', () => {
    cy.visit('/apartments/puerto-del-fin-del-mundo');
    cy.selectDates('2024-12-01', '2024-12-05');
    cy.fillBookingForm();
    cy.completePayment();
    cy.should('contain', 'Reserva confirmada');
  });
});
```

Este diseño proporciona una base sólida para implementar todos los requisitos definidos en los 8 sprints, manteniendo la escalabilidad, seguridad y mantenibilidad como principios fundamentales.
## Segur
idad y Autenticación

### Modelo de Seguridad

#### Autenticación
- **JWT Tokens**: Para sesiones de usuario con expiración configurable
- **Refresh Tokens**: Para renovación automática de sesiones
- **OAuth Integration**: Soporte para login con Google/Facebook (futuro)
- **Password Hashing**: bcrypt para almacenamiento seguro de contraseñas

#### Autorización por Roles

```typescript
enum UserRole {
  GUEST = 'guest',        // Usuario no autenticado
  CLIENT = 'client',      // Cliente registrado
  STAFF = 'staff',        // Personal del alojamiento
  ADMIN = 'admin'         // Administrador completo
}

interface Permission {
  resource: string;
  actions: string[];
}

const RolePermissions: Record<UserRole, Permission[]> = {
  [UserRole.GUEST]: [
    { resource: 'apartments', actions: ['read'] },
    { resource: 'reviews', actions: ['read'] }
  ],
  [UserRole.CLIENT]: [
    { resource: 'apartments', actions: ['read'] },
    { resource: 'reservations', actions: ['create', 'read'] },
    { resource: 'reviews', actions: ['create', 'read'] },
    { resource: 'complaints', actions: ['create'] }
  ],
  [UserRole.STAFF]: [
    { resource: 'reservations', actions: ['read', 'update'] },
    { resource: 'reviews', actions: ['read', 'update'] },
    { resource: 'complaints', actions: ['read', 'update'] }
  ],
  [UserRole.ADMIN]: [
    { resource: '*', actions: ['*'] }
  ]
};
```

#### Medidas de Seguridad

- **HTTPS Enforcement**: Redirección automática a HTTPS en producción
- **CSRF Protection**: Tokens CSRF para formularios críticos
- **XSS Prevention**: Sanitización de inputs y Content Security Policy
- **SQL Injection Prevention**: Uso de Prisma ORM con queries parametrizadas
- **Rate Limiting**: Limitación de requests por IP y usuario
- **Input Validation**: Validación estricta en frontend y backend

### Configuración de Seguridad

```typescript
// Middleware de seguridad
const securityHeaders = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

// Rate limiting por endpoint
const rateLimits = {
  '/api/auth/login': { requests: 5, window: '15m' },
  '/api/reservations': { requests: 10, window: '1h' },
  '/api/payments': { requests: 3, window: '5m' }
};
```

## Performance y Optimización

### Estrategias de Optimización

#### Frontend Performance
- **Code Splitting**: División automática de código por rutas
- **Image Optimization**: Next.js Image component con lazy loading
- **Bundle Analysis**: Análisis regular del tamaño de bundles
- **Critical CSS**: Inlining de CSS crítico para first paint
- **Service Workers**: Cache de recursos estáticos (futuro)

#### Backend Performance
- **Database Indexing**: Índices optimizados para queries frecuentes
- **Connection Pooling**: Pool de conexiones a base de datos
- **Query Optimization**: Análisis y optimización de queries N+1
- **API Response Caching**: Cache de respuestas con TTL apropiado

#### Caching Strategy

```typescript
// Configuración de cache por tipo de dato
const CacheConfig = {
  apartments: {
    ttl: 3600, // 1 hora
    key: 'apartments:list',
    invalidateOn: ['apartment:update', 'apartment:create']
  },
  availability: {
    ttl: 300, // 5 minutos
    key: 'availability:{apartmentId}:{date}',
    invalidateOn: ['reservation:create', 'reservation:update']
  },
  reviews: {
    ttl: 1800, // 30 minutos
    key: 'reviews:{apartmentId}',
    invalidateOn: ['review:approve', 'review:create']
  }
};
```

### Métricas de Performance

- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Lighthouse Score**: Target > 90 en todas las categorías
- **API Response Time**: < 200ms para endpoints críticos
- **Database Query Time**: < 50ms para queries optimizadas

## Integraciones Externas

### Pasarelas de Pago

#### MercadoPago (Argentina)
```typescript
interface MercadoPagoConfig {
  publicKey: string;
  accessToken: string;
  webhookUrl: string;
  successUrl: string;
  failureUrl: string;
}

const createPaymentPreference = async (reservation: Reservation) => {
  const preference = {
    items: [{
      title: `Reserva ${reservation.apartment.name}`,
      quantity: 1,
      unit_price: reservation.totalAmount
    }],
    payer: {
      email: reservation.guestEmail,
      name: reservation.guestName
    },
    external_reference: reservation.id,
    notification_url: process.env.MERCADOPAGO_WEBHOOK_URL
  };
  
  return mercadopago.preferences.create(preference);
};
```

#### Stripe (Internacional)
```typescript
const createStripePaymentIntent = async (reservation: Reservation) => {
  return stripe.paymentIntents.create({
    amount: Math.round(reservation.totalAmount * 100), // centavos
    currency: 'usd',
    metadata: {
      reservationId: reservation.id,
      apartmentId: reservation.apartmentId
    }
  });
};
```

### Sincronización de Calendarios

#### iCal Integration
```typescript
interface CalendarSync {
  apartmentId: string;
  externalUrl: string;
  lastSync: Date;
  provider: 'booking' | 'airbnb' | 'vrbo';
}

const syncExternalCalendar = async (sync: CalendarSync) => {
  const icalData = await fetch(sync.externalUrl);
  const events = parseICalendar(icalData);
  
  // Bloquear fechas ocupadas
  for (const event of events) {
    await createBlockedDates({
      apartmentId: sync.apartmentId,
      startDate: event.start,
      endDate: event.end,
      source: sync.provider
    });
  }
};
```

### Servicios de Email

#### Configuración de Email Templates
```typescript
interface EmailTemplate {
  id: string;
  subject: string;
  htmlContent: string;
  variables: string[];
}

const EmailTemplates = {
  BOOKING_CONFIRMATION: {
    id: 'booking-confirmation',
    subject: 'Confirmación de Reserva - {{apartmentName}}',
    variables: ['guestName', 'apartmentName', 'checkIn', 'checkOut']
  },
  PAYMENT_SUCCESS: {
    id: 'payment-success',
    subject: 'Pago Confirmado - Reserva {{reservationId}}',
    variables: ['guestName', 'amount', 'reservationId']
  }
};
```

## Monitorización y Logging

### Sistema de Logging

#### Niveles de Log
```typescript
enum LogLevel {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  DEBUG = 'debug'
}

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: Date;
  userId?: string;
  requestId?: string;
  metadata?: Record<string, any>;
}
```

#### Eventos Críticos a Monitorear
- **Reservas**: Creación, confirmación, cancelación
- **Pagos**: Intentos, éxitos, fallos, reembolsos
- **Errores**: 4xx, 5xx, timeouts, excepciones
- **Performance**: Queries lentas, endpoints lentos
- **Seguridad**: Intentos de login fallidos, accesos no autorizados

### Métricas de Negocio

```typescript
interface BusinessMetrics {
  // Reservas
  totalReservations: number;
  conversionRate: number; // visitas -> reservas
  averageBookingValue: number;
  
  // Ocupación
  occupancyRate: number;
  revenuePerAvailableRoom: number;
  
  // Satisfacción
  averageRating: number;
  reviewCount: number;
  complaintRate: number;
}
```

## Deployment y DevOps

### Estrategia de Deployment

#### Ambientes
- **Development**: Local development con hot reload
- **Staging**: Ambiente de pruebas con datos de test
- **Production**: Ambiente productivo con datos reales

#### CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Run tests
        run: npm test
      - name: Run E2E tests
        run: npm run test:e2e

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

### Variables de Entorno

```typescript
// Configuración por ambiente
interface EnvironmentConfig {
  DATABASE_URL: string;
  NEXTAUTH_SECRET: string;
  MERCADOPAGO_ACCESS_TOKEN: string;
  STRIPE_SECRET_KEY: string;
  REDIS_URL: string;
  SENTRY_DSN: string;
  EMAIL_API_KEY: string;
  INSTAGRAM_ACCESS_TOKEN: string;
  WHATSAPP_NUMBER: string;
}
```

## Consideraciones de Escalabilidad

### Arquitectura Futura

#### Microservicios (Fase 2)
- **Booking Service**: Gestión de reservas y disponibilidad
- **Payment Service**: Procesamiento de pagos
- **Notification Service**: Emails y notificaciones push
- **Analytics Service**: Reportes y métricas

#### Database Scaling
- **Read Replicas**: Para consultas de solo lectura
- **Sharding**: Particionamiento por región o apartamento
- **Connection Pooling**: Optimización de conexiones

#### CDN y Edge Computing
- **Static Assets**: Imágenes y archivos estáticos en CDN
- **Edge Functions**: Lógica de negocio cerca del usuario
- **Geographic Distribution**: Servidores en múltiples regiones

### Límites y Capacidad

```typescript
interface SystemLimits {
  maxConcurrentUsers: 1000;
  maxReservationsPerDay: 500;
  maxFileUploadSize: '10MB';
  maxApiRequestsPerMinute: 100;
  databaseConnectionPool: 20;
}
```

Este diseño proporciona una base sólida y escalable para implementar Robinson Alojamientos, cubriendo todos los aspectos técnicos necesarios para los 8 sprints planificados.