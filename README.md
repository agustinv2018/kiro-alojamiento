# Robinson Alojamientos

Sistema de gestión de alojamientos para departamentos en Ushuaia, Tierra del Fuego.

## Características

- 🏠 Catálogo de departamentos con fotos y detalles
- 📅 Sistema de reservas con calendario de disponibilidad
- 💳 Pagos online con MercadoPago y Stripe
- ⭐ Sistema de reseñas y calificaciones
- 📱 Integración con WhatsApp Business
- 📊 Panel administrativo completo
- 🌐 Soporte multiidioma (ES/EN/PT)
- 📈 Reportes y analytics

## Stack Tecnológico

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Base de datos**: PostgreSQL (Supabase)
- **Pagos**: MercadoPago, Stripe
- **Deployment**: Vercel
- **Monitoreo**: Sentry

## Desarrollo

### Prerrequisitos

- Node.js 18+
- PostgreSQL
- Cuenta en Supabase (opcional)

### Instalación

1. Clona el repositorio:
\`\`\`bash
git clone https://github.com/tu-usuario/robinson-alojamientos.git
cd robinson-alojamientos
\`\`\`

2. Instala las dependencias:
\`\`\`bash
npm install
\`\`\`

3. Configura las variables de entorno:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Configura la base de datos:
\`\`\`bash
npx prisma migrate dev
npx prisma db seed
\`\`\`

5. Inicia el servidor de desarrollo:
\`\`\`bash
npm run dev
\`\`\`

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Scripts Disponibles

- \`npm run dev\` - Inicia el servidor de desarrollo
- \`npm run build\` - Construye la aplicación para producción
- \`npm run start\` - Inicia el servidor de producción
- \`npm run lint\` - Ejecuta el linter

## Estructura del Proyecto

\`\`\`
src/
├── app/                 # App Router (Next.js 14)
│   ├── globals.css     # Estilos globales
│   ├── layout.tsx      # Layout principal
│   └── page.tsx        # Página de inicio
├── components/         # Componentes reutilizables
├── lib/               # Utilidades y configuraciones
└── types/             # Definiciones de tipos TypeScript
\`\`\`

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (\`git checkout -b feature/AmazingFeature\`)
3. Commit tus cambios (\`git commit -m 'Add some AmazingFeature'\`)
4. Push a la rama (\`git push origin feature/AmazingFeature\`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo \`LICENSE\` para más detalles.