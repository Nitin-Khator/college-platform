import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const nirfData = [
  // Engineering
  { name: 'Indian Institute of Technology (IIT) Madras', rank: 1, cat: 'Engineering', score: 89.42 },
  { name: 'Indian Institute of Technology (IIT) Bombay', rank: 2, cat: 'Engineering', score: 87.67 },
  { name: 'Indian Institute of Technology (IIT) Delhi', rank: 3, cat: 'Engineering', score: 87.09 },
  { name: 'Indian Institute of Technology (IIT) Kanpur', rank: 4, cat: 'Engineering', score: 86.18 },
  { name: 'Indian Institute of Technology (IIT) Roorkee', rank: 5, cat: 'Engineering', score: 83.13 },
  { name: 'Indian Institute of Technology (IIT) Kharagpur', rank: 6, cat: 'Engineering', score: 82.20 },
  { name: 'Indian Institute of Technology (IIT) Guwahati', rank: 7, cat: 'Engineering', score: 80.89 },
  { name: 'Indian Institute of Technology (IIT) Hyderabad', rank: 8, cat: 'Engineering', score: 79.23 },
  { name: 'National Institute of Technology (NIT) Trichy', rank: 9, cat: 'Engineering', score: 78.43 },
  { name: 'Indian Institute of Technology (ISM) Dhanbad', rank: 10, cat: 'Engineering', score: 77.20 },
  // Medical
  { name: 'All India Institute of Medical Sciences (AIIMS), New Delhi', rank: 1, cat: 'Medical', score: 94.32 },
  { name: 'Post Graduate Institute of Medical Education and Research (PGIMER), Chandigarh', rank: 2, cat: 'Medical', score: 81.10 },
  { name: 'Christian Medical College (CMC), Vellore', rank: 3, cat: 'Medical', score: 75.29 },
  { name: 'Jawaharlal Institute of Postgraduate Medical Education & Research (JIPMER)', rank: 4, cat: 'Medical', score: 73.11 },
  { name: 'Amrita Vishwa Vidyapeetham, Coimbatore', rank: 5, cat: 'Medical', score: 72.33 },
  // Management
  { name: 'Indian Institute of Management (IIM) Ahmedabad', rank: 1, cat: 'Management', score: 83.20 },
  { name: 'Indian Institute of Management (IIM) Bangalore', rank: 2, cat: 'Management', score: 80.89 },
  { name: 'Indian Institute of Management (IIM) Calcutta', rank: 3, cat: 'Management', score: 78.14 },
  { name: 'Shri Ram College of Commerce (SRCC), Delhi', rank: 4, cat: 'Management', score: 75.10 },
  { name: 'Christ University, Bangalore', rank: 5, cat: 'Management', score: 74.50 },
  // Law
  { name: 'National Law School of India University (NLSIU), Bangalore', rank: 1, cat: 'Law', score: 80.52 },
  { name: 'National Law University (NLU), Delhi', rank: 2, cat: 'Law', score: 73.91 },
  { name: 'NALSAR University of Law, Hyderabad', rank: 3, cat: 'Law', score: 73.76 },
  { name: 'National Law University (NLU), Jodhpur', rank: 4, cat: 'Law', score: 71.30 },
  // Design
  { name: 'National Institute of Design (NID), Ahmedabad', rank: 1, cat: 'Design', score: 70.10 },
  { name: 'National Institute of Fashion Technology (NIFT), Delhi', rank: 2, cat: 'Design', score: 68.20 },
  { name: 'CEPT University, Ahmedabad', rank: 3, cat: 'Design', score: 66.50 }
];

async function main() {
  console.log('Starting NIRF updates...');
  
  for (const item of nirfData) {
    try {
      await prisma.$executeRaw`UPDATE "College" SET "nirfRank" = ${item.rank}, "nirfCategory" = ${item.cat}, "nirfScore" = ${item.score} WHERE "name" = ${item.name}`;
      console.log(`Updated NIRF for ${item.name}`);
    } catch (e) {
      console.error(`Failed to update NIRF for ${item.name}:`, e);
    }
  }

  console.log('Finished updating NIRF!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
