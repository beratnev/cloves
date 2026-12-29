import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const revalidate = 3600

export async function GET() {
  try {
    const banners = await prisma.banner.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        order: 'asc',
      },
    })
    
    return NextResponse.json(banners, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    })
  } catch (error) {
    console.error("[BANNERS_GET]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}
