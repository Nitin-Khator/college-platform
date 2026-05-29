import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const idsString = searchParams.get('ids');
    if (!idsString) {
      return NextResponse.json({ error: 'Missing ids parameter' }, { status: 400 });
    }

    const ids = idsString.split(',').slice(0, 3);

    const colleges = await prisma.college.findMany({
      where: {
        id: { in: ids }
      }
    });

    return NextResponse.json(colleges);
  } catch (error) {
    console.error('Error comparing colleges:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
