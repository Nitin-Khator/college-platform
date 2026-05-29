import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await context.params;
    const { id } = resolvedParams;
    const college = await prisma.college.findUnique({
      where: { id },
      include: {
        reviews: {
          include: { user: { select: { email: true } } },
          orderBy: { createdAt: 'desc' }
        },
        cutoffs: true,
        courseDetails: true,
      }
    });

    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 });
    }

    return NextResponse.json(college);
  } catch (error) {
    console.error('Error fetching college details:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
