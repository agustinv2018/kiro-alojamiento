# Database Setup - Robinson Alojamientos

## Supabase Configuration

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be ready

### 2. Get Connection String
1. Go to Project Settings > Database
2. Copy the connection string under "Connection string"
3. Replace `[YOUR-PASSWORD]` with your database password

### 3. Update Environment Variables
Update your `.env.local` file with the actual Supabase connection string:

```bash
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
```

### 4. Run Database Migration
Once you have configured the DATABASE_URL, run:

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed initial data
npm run db:seed
```

### 5. Verify Setup
You can verify the setup by running:

```bash
# Open Prisma Studio to view data
npm run db:studio
```

## Database Schema

The initial schema includes:

### Apartment Model
- `id`: Unique identifier (cuid)
- `name`: Apartment name
- `description`: Full description
- `basePrice`: Base price per night
- `capacity`: Maximum number of guests
- `images`: Array of image URLs
- `amenities`: Array of amenities
- `slug`: URL-friendly identifier
- `isActive`: Whether the apartment is active
- `icalUrl`: Optional iCal URL for external calendar sync
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

## Seed Data

The seed script creates 3 sample apartments:
1. **Puerto del Fin del Mundo** - 2 guests, $85/night
2. **Refugio Austral** - 4 guests, $120/night  
3. **Tierra del Fuego Loft** - 3 guests, $95/night

## Troubleshooting

### Connection Issues
- Verify your Supabase project is active
- Check that the DATABASE_URL is correctly formatted
- Ensure your IP is allowed in Supabase (check Network Restrictions)

### Migration Issues
- If migrations fail, try `npm run db:push` instead
- For production, always use proper migrations with `npm run db:migrate`

### Seed Issues
- Make sure the database schema is applied first
- Check that all required fields are provided in seed data