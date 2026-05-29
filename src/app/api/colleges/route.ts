import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';

const querySchema = z.object({
  search: z.string().optional(),
  stream: z.string().optional(),
  ownership: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
  exam: z.string().optional(),
  sort: z.string().optional(),
  fees_min: z.string().optional().transform(v => v ? parseInt(v) : undefined),
  fees_max: z.string().optional().transform(v => v ? parseInt(v) : undefined),
  rating: z.string().optional().transform(v => v ? parseFloat(v) : undefined),
  page: z.string().optional().transform(v => v ? parseInt(v) : 1),
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = Object.fromEntries(searchParams.entries());
    
    const parsed = querySchema.safeParse(query);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid query parameters' }, { status: 400 });
    }

    const { search, stream, ownership, state, city, exam, sort, fees_min, fees_max, rating, page } = parsed.data;
    const limit = 10;
    const skip = ((page ?? 1) - 1) * limit;

    const andConditions: any[] = [];

    if (search) {
      const searchWords = search.split(/\s+/).filter(Boolean);
      searchWords.forEach(word => {
        andConditions.push({
          OR: [
            { name: { contains: word, mode: 'insensitive' as const } },
            { location: { contains: word, mode: 'insensitive' as const } },
            { overview: { contains: word, mode: 'insensitive' as const } },
            { stream: { contains: word, mode: 'insensitive' as const } },
            { city: { contains: word, mode: 'insensitive' as const } },
            { state: { contains: word, mode: 'insensitive' as const } },
          ]
        });
      });
    }
    
    if (stream && stream !== 'All') {
      andConditions.push({ stream: { in: stream.split(',').map(s => s.trim()) } });
    }
    if (ownership && ownership !== 'All') {
      andConditions.push({ ownership: { in: ownership.split(',').map(s => s.trim()) } });
    }
    if (state) {
      andConditions.push({ state: { in: state.split(',').map(s => s.trim()) } });
    }
    if (city) {
      andConditions.push({ city: { in: city.split(',').map(s => s.trim()) } });
    }
    if (exam) {
      andConditions.push({ cutoffs: { some: { exam: { in: exam.split(',').map(s => s.trim()) } } } });
    }
    
    if (fees_min !== undefined || fees_max !== undefined) {
      const feesFilter: any = {};
      if (fees_min !== undefined) feesFilter.gte = fees_min;
      if (fees_max !== undefined) feesFilter.lte = fees_max;
      andConditions.push({ fees: feesFilter });
    }
    if (rating !== undefined) {
      andConditions.push({ rating: { gte: rating } });
    }

    const whereClause = andConditions.length > 0 ? { AND: andConditions } : {};

    let orderByClause: any = { rating: 'desc' };
    if (sort === 'Rank') orderByClause = { nirfRank: 'asc' };
    else if (sort === 'Fees') orderByClause = { fees: 'asc' };
    else if (sort === 'Placement') orderByClause = { avgPackage: 'desc' };

    const [colleges, total] = await Promise.all([
      prisma.college.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: orderByClause,
      }),
      prisma.college.count({ where: whereClause })
    ]);

    return NextResponse.json({
      colleges,
      pagination: {
        total,
        page: page ?? 1,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Error fetching colleges:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
