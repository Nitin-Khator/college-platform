import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { collegeId } = await request.json();

    const existing = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: { userId: user.id, collegeId }
      }
    });

    if (existing) {
      await prisma.savedCollege.delete({ where: { id: existing.id } });
      return NextResponse.json({ message: 'Removed from saved', saved: false });
    } else {
      await prisma.savedCollege.create({
        data: { userId: user.id, collegeId }
      });
      return NextResponse.json({ message: 'Added to saved', saved: true });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
