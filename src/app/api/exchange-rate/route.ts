import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const revalidate = 3600

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET() {
  try {
    const rateSetting = await prisma.setting.findUnique({
      where: { key: 'TRY_EXCHANGE_RATE' }
    })
    
    if (rateSetting) {
      return NextResponse.json(
        { rate: parseFloat(rateSetting.value), updatedAt: rateSetting.updatedAt.toISOString() },
        { headers: CACHE_HEADERS }
      )
    }
    return NextResponse.json(
      { rate: 33.5, updatedAt: new Date().toISOString() },
      { headers: CACHE_HEADERS }
    )
  } catch (error) {
    console.error('Error reading exchange rate:', error)
    return NextResponse.json(
      { rate: 33.5, updatedAt: new Date().toISOString() },
      { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600' } }
    )
  }
}
