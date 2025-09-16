import { Apartment as PrismaApartment } from '@prisma/client'

export type Apartment = PrismaApartment

export interface ApartmentWithDetails extends Apartment {
  // Future extensions can be added here
  averageRating?: number
  reviewCount?: number
}

export interface CreateApartmentData {
  name: string
  description: string
  basePrice: number
  capacity: number
  images: string[]
  amenities: string[]
  slug: string
  isActive?: boolean
  icalUrl?: string
}

export interface UpdateApartmentData extends Partial<CreateApartmentData> {
  id: string
}