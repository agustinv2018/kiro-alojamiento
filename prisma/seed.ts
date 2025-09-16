import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create sample apartments
  const apartments = [
    {
      name: 'Puerto del Fin del Mundo',
      description: 'Departamento con vista al canal Beagle, ubicado en el centro de Ushuaia. Ideal para parejas que buscan una experiencia única en el fin del mundo.',
      basePrice: 85.0,
      capacity: 2,
      images: [
        '/images/apartments/puerto-1.jpg',
        '/images/apartments/puerto-2.jpg',
        '/images/apartments/puerto-3.jpg'
      ],
      amenities: [
        'WiFi gratuito',
        'Calefacción',
        'Cocina equipada',
        'Vista al canal',
        'TV por cable',
        'Ropa de cama incluida'
      ],
      slug: 'puerto-del-fin-del-mundo',
      isActive: true
    },
    {
      name: 'Refugio Austral',
      description: 'Acogedor departamento para familias, con todas las comodidades necesarias para una estadía confortable en Ushuaia.',
      basePrice: 120.0,
      capacity: 4,
      images: [
        '/images/apartments/refugio-1.jpg',
        '/images/apartments/refugio-2.jpg',
        '/images/apartments/refugio-3.jpg'
      ],
      amenities: [
        'WiFi gratuito',
        'Calefacción',
        'Cocina completa',
        'Lavadora',
        'TV Smart',
        'Estacionamiento',
        'Ropa de cama incluida'
      ],
      slug: 'refugio-austral',
      isActive: true
    },
    {
      name: 'Tierra del Fuego Loft',
      description: 'Moderno loft con diseño contemporáneo, perfecto para viajeros que buscan estilo y comodidad en el corazón de Ushuaia.',
      basePrice: 95.0,
      capacity: 3,
      images: [
        '/images/apartments/loft-1.jpg',
        '/images/apartments/loft-2.jpg',
        '/images/apartments/loft-3.jpg'
      ],
      amenities: [
        'WiFi gratuito',
        'Calefacción',
        'Cocina moderna',
        'Balcón',
        'TV Smart',
        'Aire acondicionado',
        'Ropa de cama incluida'
      ],
      slug: 'tierra-del-fuego-loft',
      isActive: true
    }
  ]

  console.log('Seeding apartments...')
  
  for (const apartment of apartments) {
    const created = await prisma.apartment.upsert({
      where: { slug: apartment.slug },
      update: apartment,
      create: apartment,
    })
    console.log(`Created apartment: ${created.name}`)
  }

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })