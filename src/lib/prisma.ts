import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const globalForPrisma = global as unknown as { prisma: any }

let prismaInstance: any = null

try {
  if (globalForPrisma.prisma) {
    prismaInstance = globalForPrisma.prisma
  } else {
    const connectionString = process.env.DATABASE_URL
    if (!connectionString) {
      throw new Error('DATABASE_URL is not defined in environment variables')
    }
    const pool = new Pool({ connectionString })
    const adapter = new PrismaPg(pool)
    prismaInstance = new PrismaClient({
      adapter,
      log: ['error'],
    })
  }

  if (prismaInstance && process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prismaInstance
  }
} catch (err) {
  console.warn('Prisma Client instantiation failed. Fallback storage will be used.', err)
}

export const prisma = prismaInstance

