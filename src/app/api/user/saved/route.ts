import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const savedColleges = await prisma.savedCollege.findMany({
      where: { userId: user.id },
      include: { college: true },
    });

    const savedComparisons = await prisma.savedComparison.findMany({
      where: { userId: user.id },
    });

    return NextResponse.json({
      savedColleges: savedColleges.map(sc => sc.college),
      savedComparisons
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
