import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const specificImages = {
  'Indian Institute of Technology (IIT) Bombay': 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=450&fit=crop',
  'Indian Institute of Technology (IIT) Delhi': 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&h=450&fit=crop',
  'Indian Institute of Technology (IIT) Madras': 'https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?w=800&h=450&fit=crop',
  'Indian Institute of Technology (IIT) Kanpur': 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&h=450&fit=crop',
  'National Institute of Technology (NIT) Trichy': 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=450&fit=crop',
  'All India Institute of Medical Sciences (AIIMS), New Delhi': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=450&fit=crop',
  'Shri Ram College of Commerce (SRCC), Delhi': 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=450&fit=crop',
  'National Law School of India University (NLSIU), Bangalore': 'https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=450&fit=crop',
  'National Institute of Design (NID), Ahmedabad': 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=800&h=450&fit=crop'
};

const categoryImages = {
  Engineering: ['1567532706057-0466453982e0', '1562774053-701939374585', '1607237138185-eedd9c632b0b'],
  Medical: ['1519494026892-80bbd2d6fd0d', '1551601697-834038483'],
  Commerce: ['1580582932707-520aed937b7b', '1568667256549-094345857637'],
  Arts: ['1541462608143-67571c6738dd', '1524178527-391307f59d57']
};

async function main() {
  console.log('Starting image updates...');
  
  // 1. Update specific images
  for (const [name, url] of Object.entries(specificImages)) {
    try {
      await prisma.$executeRaw`UPDATE "College" SET "imageUrl" = ${url} WHERE "name" = ${name}`;
      console.log(`Updated specific image for ${name}`);
    } catch (e) {
      console.error(`Failed to update ${name}:`, e);
    }
  }

  // 2. Update remaining by category
  const allColleges = await prisma.college.findMany({
    select: { id: true, name: true, stream: true }
  });

  const specificNames = Object.keys(specificImages);
  
  let engIdx = 0, medIdx = 0, comIdx = 0, artIdx = 0;
  
  for (const college of allColleges) {
    if (specificNames.includes(college.name)) continue; // skip already updated

    let photoId = '';
    if (college.stream === 'Engineering') {
      photoId = categoryImages.Engineering[engIdx % categoryImages.Engineering.length];
      engIdx++;
    } else if (college.stream === 'Medical') {
      photoId = categoryImages.Medical[medIdx % categoryImages.Medical.length];
      medIdx++;
    } else if (college.stream === 'Commerce' || college.stream === 'Management') {
      photoId = categoryImages.Commerce[comIdx % categoryImages.Commerce.length];
      comIdx++;
    } else {
      photoId = categoryImages.Arts[artIdx % categoryImages.Arts.length];
      artIdx++;
    }

    const url = `https://images.unsplash.com/photo-${photoId}?w=800&h=450&fit=crop`;
    await prisma.$executeRaw`UPDATE "College" SET "imageUrl" = ${url} WHERE "id" = ${college.id}`;
  }

  console.log('Finished updating all images!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
