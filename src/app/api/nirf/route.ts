import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || 'Engineering';
    
    const colleges = await prisma.college.findMany({
      where: {
        nirfRank: { not: null },
        nirfCategory: { equals: category, mode: 'insensitive' }
      },
      orderBy: { nirfRank: 'asc' },
      take: 10
    });
    
    return NextResponse.json({ colleges });
  } catch (error) {
    console.error('Error fetching NIRF rankings:', error);
    return NextResponse.json({ colleges: [] }, { status: 500 });
  }
}
