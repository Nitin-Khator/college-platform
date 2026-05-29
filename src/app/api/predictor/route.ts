import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';

const predictorSchema = z.object({
  exam: z.string(),
  rank: z.number(),
  category: z.string().optional().default("General"),
  gender: z.string().optional().default("Neutral"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = predictorSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid body parameters' }, { status: 400 });
    }

    const { exam, rank, category, gender } = parsed.data;

    let effectiveRank = rank;
    if (category === 'OBC-NCL' || category === 'OBC') effectiveRank = rank * 1.5;
    else if (category === 'SC') effectiveRank = rank * 3;
    else if (category === 'ST') effectiveRank = rank * 4;
    else if (category === 'PwD') effectiveRank = rank * 5;

    let cutoffs = await prisma.cutoffData.findMany({
      where: {
        exam: { equals: exam, mode: 'insensitive' },
        closeRank: { gte: effectiveRank },
        openRank: { lte: effectiveRank * 2 }
      },
      include: {
        college: true
      },
      orderBy: {
        openRank: 'asc'
      }
    });

    let isReach = false;
    if (cutoffs.length === 0) {
      cutoffs = await prisma.cutoffData.findMany({
        where: {
          exam: { equals: exam, mode: 'insensitive' },
          closeRank: { gte: effectiveRank * 0.5 },
          openRank: { lte: effectiveRank * 2 }
        },
        include: {
          college: true
        },
        orderBy: {
          openRank: 'asc'
        }
      });
      isReach = true;
    }

    const uniqueCollegesMap = new Map();
    for (const cutoff of cutoffs) {
      if (!uniqueCollegesMap.has(cutoff.collegeId)) {
        uniqueCollegesMap.set(cutoff.collegeId, {
          college: cutoff.college,
          cutoffData: { openRank: cutoff.openRank, closeRank: cutoff.closeRank }
        });
      }
    }

    const recommendedColleges = Array.from(uniqueCollegesMap.values()).map(item => ({
      ...item.college,
      cutoffData: item.cutoffData
    }));

    return NextResponse.json({ 
      recommendedColleges, 
      message: isReach ? "Colleges you may qualify with better preparation" : "Safe matches" 
    });

  } catch (error) {
    console.error('Error predicting colleges:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
