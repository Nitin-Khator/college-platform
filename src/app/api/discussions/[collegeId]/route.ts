import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET(
  request: Request,
  context: { params: Promise<{ collegeId: string }> }
) {
  try {
    const { collegeId } = await context.params;
    const discussions = await prisma.discussion.findMany({
      where: { collegeId },
      include: {
        user: { select: { email: true } },
        answers: {
          include: { user: { select: { email: true } } },
          orderBy: { createdAt: 'asc' }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(discussions);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ collegeId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 401 });

    const { collegeId } = await context.params;
    const body = await request.json();
    
    if (body.type === 'answer') {
       const { discussionId, content } = body;
       const answer = await prisma.answer.create({
         data: { discussionId, content, userId: user.id }
       });
       return NextResponse.json(answer);
    } else {
       const { question } = body;
       const discussion = await prisma.discussion.create({
         data: { question, collegeId, userId: user.id }
       });
       return NextResponse.json(discussion);
    }
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
