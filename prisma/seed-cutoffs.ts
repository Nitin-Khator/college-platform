import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const cutoffDataArray = [
  { name: 'Indian Institute of Technology (IIT) Bombay', exam: 'JEE Main', open: 67, close: 156 },
  { name: 'Indian Institute of Technology (IIT) Delhi', exam: 'JEE Main', open: 45, close: 201 },
  { name: 'Indian Institute of Technology (IIT) Madras', exam: 'JEE Main', open: 89, close: 312 },
  { name: 'Indian Institute of Technology (IIT) Kanpur', exam: 'JEE Main', open: 112, close: 445 },
  { name: 'Indian Institute of Technology (IIT) Roorkee', exam: 'JEE Main', open: 234, close: 867 },
  { name: 'Indian Institute of Technology (IIT) Kharagpur', exam: 'JEE Main', open: 267, close: 1023 },
  { name: 'Indian Institute of Technology (IIT) Guwahati', exam: 'JEE Main', open: 445, close: 2341 },
  { name: 'Indian Institute of Technology (ISM) Dhanbad', exam: 'JEE Main', open: 1890, close: 8934 },
  { name: 'National Institute of Technology (NIT) Trichy', exam: 'JEE Main', open: 2341, close: 12450 },
  { name: 'National Institute of Technology (NIT) Warangal', exam: 'JEE Main', open: 3456, close: 18900 },
  { name: 'BITS Pilani', exam: 'BITSAT', open: 234, close: 456 },
  { name: 'Vellore Institute of Technology (VIT)', exam: 'VITEEE', open: 1, close: 50000 },
  { name: 'Delhi Technological University (DTU)', exam: 'JEE Main', open: 234, close: 4567 },

  { name: 'All India Institute of Medical Sciences (AIIMS), New Delhi', exam: 'NEET UG', open: 1, close: 50 },
  { name: 'Jawaharlal Institute of Postgraduate Medical Education & Research (JIPMER)', exam: 'NEET UG', open: 51, close: 200 },
  { name: 'Christian Medical College (CMC), Vellore', exam: 'NEET UG', open: 201, close: 500 },
  { name: 'AIIMS Jodhpur', exam: 'NEET UG', open: 501, close: 1200 },
  { name: 'Maulana Azad Medical College, New Delhi', exam: 'NEET UG', open: 1201, close: 3000 },

  { name: 'Indian Institute of Management (IIM) Ahmedabad', exam: 'CAT', open: 99, close: 100 },
  { name: 'Indian Institute of Management (IIM) Bangalore', exam: 'CAT', open: 98, close: 100 },
  { name: 'Shri Ram College of Commerce (SRCC), Delhi', exam: 'CUET', open: 95, close: 100 },
  { name: 'Christ University, Bangalore', exam: 'CUET', open: 85, close: 95 },

  { name: 'National Law School of India University (NLSIU), Bangalore', exam: 'CLAT', open: 1, close: 100 },
  { name: 'National Law University (NLU), Delhi', exam: 'CLAT', open: 101, close: 300 },
  { name: 'NALSAR University of Law, Hyderabad', exam: 'CLAT', open: 301, close: 600 }
];

async function main() {
  console.log('Starting Cutoff deletions...');
  // Delete all cutoffs to start fresh
  await prisma.cutoffData.deleteMany({});

  console.log('Starting Cutoff updates...');
  for (const item of cutoffDataArray) {
    try {
      const college = await prisma.college.findFirst({
        where: { name: { contains: item.name.substring(0, 15) } }
      });
      if (college) {
        await prisma.cutoffData.create({
          data: {
            exam: item.exam,
            year: 2024,
            category: 'General',
            gender: 'Neutral',
            openRank: item.open,
            closeRank: item.close,
            collegeId: college.id
          }
        });
        console.log(`Created Cutoff for ${item.name}`);
      } else {
        console.log(`College not found for ${item.name}`);
      }
    } catch (e) {
      console.error(`Failed to create Cutoff for ${item.name}:`, e);
    }
  }

  // Generate generic cutoffs for the rest
  const otherColleges = await prisma.college.findMany({
    where: { cutoffs: { none: {} } }
  });

  for (const col of otherColleges) {
    if (col.stream === 'Engineering') {
      await prisma.cutoffData.create({ data: { exam: 'JEE Main', year: 2024, category: 'General', gender: 'Neutral', openRank: 10000, closeRank: 40000, collegeId: col.id } });
    } else if (col.stream === 'Medical') {
      await prisma.cutoffData.create({ data: { exam: 'NEET UG', year: 2024, category: 'General', gender: 'Neutral', openRank: 3001, closeRank: 15000, collegeId: col.id } });
    } else if (col.stream === 'Law') {
      await prisma.cutoffData.create({ data: { exam: 'CLAT', year: 2024, category: 'General', gender: 'Neutral', openRank: 1000, closeRank: 3000, collegeId: col.id } });
    } else {
      await prisma.cutoffData.create({ data: { exam: 'CUET', year: 2024, category: 'General', gender: 'Neutral', openRank: 80, closeRank: 90, collegeId: col.id } });
    }
  }

  console.log('Finished updating Cutoffs!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
