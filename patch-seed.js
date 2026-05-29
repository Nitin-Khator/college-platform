const fs = require('fs');
const path = require('path');

const seedPath = path.join(__dirname, 'prisma', 'seed.ts');
let seedContent = fs.readFileSync(seedPath, 'utf8');

// 1. Remove the deleteMany calls
seedContent = seedContent.replace(/await prisma\.savedComparison\.deleteMany\(\);/g, '// await prisma.savedComparison.deleteMany();');
seedContent = seedContent.replace(/await prisma\.savedCollege\.deleteMany\(\);/g, '// await prisma.savedCollege.deleteMany();');
seedContent = seedContent.replace(/await prisma\.answer\.deleteMany\(\);/g, '// await prisma.answer.deleteMany();');
seedContent = seedContent.replace(/await prisma\.discussion\.deleteMany\(\);/g, '// await prisma.discussion.deleteMany();');
seedContent = seedContent.replace(/await prisma\.review\.deleteMany\(\);/g, '// await prisma.review.deleteMany();');
seedContent = seedContent.replace(/await prisma\.cutoffData\.deleteMany\(\);/g, '// await prisma.cutoffData.deleteMany();');
seedContent = seedContent.replace(/await prisma\.college\.deleteMany\(\);/g, '// await prisma.college.deleteMany();');
seedContent = seedContent.replace(/await prisma\.user\.deleteMany\(\);/g, '// await prisma.user.deleteMany();');

// 2. Add the new colleges to the array. We can do this by finding `async function main() {` and inserting the new array pushes before it.
const newColleges = `
const additionalColleges = [
  // Engineering
  { name: 'IIT Jodhpur', location: 'Jodhpur, Rajasthan', city: 'Jodhpur', state: 'Rajasthan', fees: 850000, rating: 4.5, stream: 'Engineering', ownership: 'Government', nirfRank: 30, nirfCategory: 'Engineering', nirfScore: 60, hostelAvailable: true, hostelFees: 100000, campusSize: 852, acceptanceRate: 2.0, avgPackage: 15, highestPackage: 50, medianPackage: 12, placementPercent: 90, topRecruiters: ['Microsoft', 'Amazon'], courses: ['B.Tech Computer Science'], overview: 'IIT Jodhpur is known for its interdisciplinary approach and modern infrastructure.', placements: 'Good placements in tech and core.', cutoffs: generateCutoffs('JEE Advanced', 2500, 3500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIT Indore', location: 'Indore, Madhya Pradesh', city: 'Indore', state: 'Madhya Pradesh', fees: 850000, rating: 4.6, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech Computer Science'], overview: 'IIT Indore is rapidly growing with strong research output.', placements: 'Excellent placements.', cutoffs: generateCutoffs('JEE Advanced', 1500, 2500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIT Patna', location: 'Patna, Bihar', city: 'Patna', state: 'Bihar', fees: 850000, rating: 4.5, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'IIT Patna is one of the new IITs doing well in placements.', placements: 'Good placements.', cutoffs: generateCutoffs('JEE Advanced', 2500, 3500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIT Mandi', location: 'Mandi, Himachal Pradesh', city: 'Mandi', state: 'Himachal Pradesh', fees: 850000, rating: 4.5, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'Nestled in the Himalayas, IIT Mandi offers great academics.', placements: 'Good placements.', cutoffs: generateCutoffs('JEE Advanced', 3000, 4000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIT Tirupati', location: 'Tirupati, Andhra Pradesh', city: 'Tirupati', state: 'Andhra Pradesh', fees: 850000, rating: 4.4, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'IIT Tirupati is a fast growing new IIT.', placements: 'Good placements.', cutoffs: generateCutoffs('JEE Advanced', 3500, 4500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIT Palakkad', location: 'Palakkad, Kerala', city: 'Palakkad', state: 'Kerala', fees: 850000, rating: 4.4, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'IIT Palakkad offers a peaceful academic environment.', placements: 'Decent placements.', cutoffs: generateCutoffs('JEE Advanced', 4000, 5000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIT Dharwad', location: 'Dharwad, Karnataka', city: 'Dharwad', state: 'Karnataka', fees: 850000, rating: 4.3, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'IIT Dharwad is making its mark in engineering education.', placements: 'Growing placements.', cutoffs: generateCutoffs('JEE Advanced', 4500, 5500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NIT Jaipur (MNIT)', location: 'Jaipur, Rajasthan', city: 'Jaipur', state: 'Rajasthan', fees: 500000, rating: 4.5, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'MNIT Jaipur is a premier NIT.', placements: 'Excellent placements.', cutoffs: generateCutoffs('JEE Main', 3000, 5000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NIT Allahabad (MNNIT)', location: 'Prayagraj, Uttar Pradesh', city: 'Prayagraj', state: 'Uttar Pradesh', fees: 500000, rating: 4.6, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'MNNIT Allahabad is known for fantastic coding culture.', placements: 'Top-notch placements.', cutoffs: generateCutoffs('JEE Main', 2500, 4000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NIT Rourkela', location: 'Rourkela, Odisha', city: 'Rourkela', state: 'Odisha', fees: 500000, rating: 4.6, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'NIT Rourkela has a beautiful campus and great research.', placements: 'Excellent placements.', cutoffs: generateCutoffs('JEE Main', 2500, 4500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NIT Kurukshetra', location: 'Kurukshetra, Haryana', city: 'Kurukshetra', state: 'Haryana', fees: 500000, rating: 4.4, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'NIT Kurukshetra provides strong core engineering foundation.', placements: 'Good placements.', cutoffs: generateCutoffs('JEE Main', 4000, 6000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NIT Silchar', location: 'Silchar, Assam', city: 'Silchar', state: 'Assam', fees: 500000, rating: 4.4, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'NIT Silchar is one of the best institutes in the North East.', placements: 'Good placements.', cutoffs: generateCutoffs('JEE Main', 6000, 10000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIIT Allahabad', location: 'Prayagraj, Uttar Pradesh', city: 'Prayagraj', state: 'Uttar Pradesh', fees: 600000, rating: 4.7, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech IT'], overview: 'IIIT Allahabad is famous for its competitive programming culture.', placements: 'Stellar IT placements.', cutoffs: generateCutoffs('JEE Main', 2000, 4000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIIT Delhi', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 800000, rating: 4.7, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'IIIT Delhi offers a very modern CS curriculum.', placements: 'Top tech placements.', cutoffs: generateCutoffs('JEE Main', 3000, 5000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'IIIT Gwalior', location: 'Gwalior, Madhya Pradesh', city: 'Gwalior', state: 'Madhya Pradesh', fees: 700000, rating: 4.5, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech IT'], overview: 'ABV-IIITM Gwalior offers integrated BTech+MBA/MTech.', placements: 'Great placements.', cutoffs: generateCutoffs('JEE Main', 4000, 7000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Jadavpur University', location: 'Kolkata, West Bengal', city: 'Kolkata', state: 'West Bengal', fees: 12000, rating: 4.8, stream: 'Engineering', ownership: 'Government', courses: ['B.E CS'], overview: 'Jadavpur University offers incredible ROI and research.', placements: 'Excellent placements.', cutoffs: generateCutoffs('WBJEE', 1, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'COEP Pune', location: 'Pune, Maharashtra', city: 'Pune', state: 'Maharashtra', fees: 400000, rating: 4.7, stream: 'Engineering', ownership: 'Government', courses: ['B.Tech CS'], overview: 'COEP is a legacy institution in Maharashtra.', placements: 'Top placements in Pune.', cutoffs: generateCutoffs('MHT CET', 10, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'BIT Mesra', location: 'Ranchi, Jharkhand', city: 'Ranchi', state: 'Jharkhand', fees: 1200000, rating: 4.5, stream: 'Engineering', ownership: 'Private', courses: ['B.Tech CS'], overview: 'BIT Mesra is a well-known private engineering college.', placements: 'Good placements.', cutoffs: generateCutoffs('JEE Main', 8000, 12000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Thapar University', location: 'Patiala, Punjab', city: 'Patiala', state: 'Punjab', fees: 1500000, rating: 4.5, stream: 'Engineering', ownership: 'Private', courses: ['B.Tech CS'], overview: 'Thapar is a leading private university.', placements: 'Excellent private college placements.', cutoffs: generateCutoffs('JEE Main', 10000, 20000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'LNM IIT', location: 'Jaipur, Rajasthan', city: 'Jaipur', state: 'Rajasthan', fees: 1400000, rating: 4.6, stream: 'Engineering', ownership: 'Private', courses: ['B.Tech CS'], overview: 'LNMIIT focuses heavily on coding and CS fundamentals.', placements: 'Very good tech placements.', cutoffs: generateCutoffs('JEE Main', 15000, 25000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },

  // Medical
  { name: 'AIIMS Bhopal', location: 'Bhopal, Madhya Pradesh', city: 'Bhopal', state: 'Madhya Pradesh', fees: 6000, rating: 4.6, stream: 'Medical', ownership: 'Government', courses: ['MBBS'], overview: 'AIIMS Bhopal is a premier medical institute.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 300, 800, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'AIIMS Patna', location: 'Patna, Bihar', city: 'Patna', state: 'Bihar', fees: 6000, rating: 4.5, stream: 'Medical', ownership: 'Government', courses: ['MBBS'], overview: 'AIIMS Patna is growing into a top choice in East India.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 500, 1200, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'AIIMS Rishikesh', location: 'Rishikesh, Uttarakhand', city: 'Rishikesh', state: 'Uttarakhand', fees: 6000, rating: 4.6, stream: 'Medical', ownership: 'Government', courses: ['MBBS'], overview: 'AIIMS Rishikesh is beautifully situated by the Ganges.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 400, 1000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'AIIMS Bhubaneswar', location: 'Bhubaneswar, Odisha', city: 'Bhubaneswar', state: 'Odisha', fees: 6000, rating: 4.7, stream: 'Medical', ownership: 'Government', courses: ['MBBS'], overview: 'AIIMS Bhubaneswar is highly preferred among new AIIMS.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 250, 700, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'SMS Medical College', location: 'Jaipur, Rajasthan', city: 'Jaipur', state: 'Rajasthan', fees: 20000, rating: 4.6, stream: 'Medical', ownership: 'Government', courses: ['MBBS'], overview: 'SMS Medical College is the top state college in Rajasthan.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 500, 1500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'BJ Medical College', location: 'Ahmedabad, Gujarat', city: 'Ahmedabad', state: 'Gujarat', fees: 25000, rating: 4.6, stream: 'Medical', ownership: 'Government', courses: ['MBBS'], overview: 'BJ Medical College is deeply respected in Gujarat.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 600, 1800, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'KEM Hospital', location: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra', fees: 50000, rating: 4.8, stream: 'Medical', ownership: 'Government', courses: ['MBBS'], overview: 'KEM is one of the foremost medical colleges in Mumbai.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 100, 500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Bangalore Medical College', location: 'Bangalore, Karnataka', city: 'Bangalore', state: 'Karnataka', fees: 60000, rating: 4.7, stream: 'Medical', ownership: 'Government', courses: ['MBBS'], overview: 'BMC is the premier medical college of Karnataka.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 300, 1000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Sri Ramachandra', location: 'Chennai, Tamil Nadu', city: 'Chennai', state: 'Tamil Nadu', fees: 1500000, rating: 4.5, stream: 'Medical', ownership: 'Private', courses: ['MBBS'], overview: 'A highly reputed private medical college in Chennai.', placements: 'Great medical careers.', cutoffs: generateCutoffs('NEET UG', 50000, 100000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },

  // Commerce
  { name: 'Jesus and Mary College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 20000, rating: 4.6, stream: 'Commerce', ownership: 'Government', courses: ['B.Com (Hons)'], overview: 'JMC is a top women\\'s college under DU.', placements: 'Good placements.', cutoffs: generateCutoffs('CUET UG', 300, 800, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Hansraj College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 20000, rating: 4.7, stream: 'Commerce', ownership: 'Government', courses: ['B.Com (Hons)'], overview: 'Hansraj is a prestigious co-ed college in DU North Campus.', placements: 'Great placements.', cutoffs: generateCutoffs('CUET UG', 200, 600, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Kirori Mal College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 20000, rating: 4.6, stream: 'Commerce', ownership: 'Government', courses: ['B.Com (Hons)'], overview: 'KMC offers excellent academics and drama culture.', placements: 'Good placements.', cutoffs: generateCutoffs('CUET UG', 250, 700, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'St. Stephens College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 30000, rating: 4.9, stream: 'Commerce', ownership: 'Government', courses: ['BA Economics'], overview: 'St. Stephen\\'s is highly elite and sought after.', placements: 'Top consulting placements.', cutoffs: generateCutoffs('CUET UG', 10, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Jai Hind College', location: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra', fees: 15000, rating: 4.6, stream: 'Commerce', ownership: 'Private', courses: ['B.Com', 'BMS'], overview: 'Jai Hind is a vibrant college in South Mumbai.', placements: 'Good corporate placements.', cutoffs: generateCutoffs('CUET UG', 500, 1500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Mithibai College', location: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra', fees: 20000, rating: 4.7, stream: 'Commerce', ownership: 'Private', courses: ['B.Com', 'BMS'], overview: 'Mithibai is known for its strong commerce programs.', placements: 'Very good placements.', cutoffs: generateCutoffs('CUET UG', 400, 1200, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Presidency College', location: 'Chennai, Tamil Nadu', city: 'Chennai', state: 'Tamil Nadu', fees: 10000, rating: 4.5, stream: 'Commerce', ownership: 'Government', courses: ['B.Com'], overview: 'Presidency College Chennai is rich in history.', placements: 'Decent placements.', cutoffs: generateCutoffs('CUET UG', 1000, 3000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Bishop Cotton', location: 'Bangalore, Karnataka', city: 'Bangalore', state: 'Karnataka', fees: 60000, rating: 4.4, stream: 'Commerce', ownership: 'Private', courses: ['B.Com'], overview: 'Bishop Cotton offers holistic education.', placements: 'Decent placements.', cutoffs: generateCutoffs('CUET UG', 2000, 5000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'FLAME University', location: 'Pune, Maharashtra', city: 'Pune', state: 'Maharashtra', fees: 800000, rating: 4.5, stream: 'Commerce', ownership: 'Private', courses: ['BBA'], overview: 'FLAME pioneered liberal education in India.', placements: 'Good modern roles.', cutoffs: generateCutoffs('CUET UG', 3000, 8000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },

  // Law
  { name: 'NLU Jodhpur', location: 'Jodhpur, Rajasthan', city: 'Jodhpur', state: 'Rajasthan', fees: 250000, rating: 4.7, stream: 'Law', ownership: 'Government', courses: ['BA LLB'], overview: 'NLU Jodhpur is a top tier national law university.', placements: 'Excellent corporate law placements.', cutoffs: generateCutoffs('CLAT', 200, 400, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NLU Mumbai', location: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra', fees: 250000, rating: 4.6, stream: 'Law', ownership: 'Government', courses: ['BA LLB'], overview: 'MNLU Mumbai is rapidly rising in ranks.', placements: 'Great firm placements.', cutoffs: generateCutoffs('CLAT', 300, 600, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NLU Lucknow', location: 'Lucknow, Uttar Pradesh', city: 'Lucknow', state: 'Uttar Pradesh', fees: 200000, rating: 4.5, stream: 'Law', ownership: 'Government', courses: ['BA LLB'], overview: 'RMLNLU Lucknow is a solid choice for law aspirants.', placements: 'Good placements.', cutoffs: generateCutoffs('CLAT', 400, 800, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NLU Raipur', location: 'Raipur, Chhattisgarh', city: 'Raipur', state: 'Chhattisgarh', fees: 200000, rating: 4.4, stream: 'Law', ownership: 'Government', courses: ['BA LLB'], overview: 'HNLU Raipur offers a lush green campus and good academics.', placements: 'Decent placements.', cutoffs: generateCutoffs('CLAT', 500, 1000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Symbiosis Law', location: 'Pune, Maharashtra', city: 'Pune', state: 'Maharashtra', fees: 400000, rating: 4.6, stream: 'Law', ownership: 'Private', courses: ['BA LLB'], overview: 'SLS Pune is one of the best private law colleges.', placements: 'Excellent corporate placements.', cutoffs: generateCutoffs('SLAT', 10, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Amity Law School', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 300000, rating: 4.2, stream: 'Law', ownership: 'Private', courses: ['BA LLB'], overview: 'Amity Law School has a sprawling campus and good mooting culture.', placements: 'Decent placements.', cutoffs: generateCutoffs('CLAT', 2000, 5000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Christ Law School', location: 'Bangalore, Karnataka', city: 'Bangalore', state: 'Karnataka', fees: 200000, rating: 4.4, stream: 'Law', ownership: 'Private', courses: ['BA LLB'], overview: 'Christ Law offers strict discipline and good learning.', placements: 'Good placements.', cutoffs: generateCutoffs('CLAT', 1500, 3500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },

  // Design & Architecture
  { name: 'NIFT Jodhpur', location: 'Jodhpur, Rajasthan', city: 'Jodhpur', state: 'Rajasthan', fees: 300000, rating: 4.4, stream: 'Design', ownership: 'Government', courses: ['B.Des'], overview: 'NIFT Jodhpur is known for integrating traditional craft with modern design.', placements: 'Good placements.', cutoffs: generateCutoffs('NIFT', 500, 1500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NIFT Mumbai', location: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra', fees: 350000, rating: 4.8, stream: 'Design', ownership: 'Government', courses: ['B.Des'], overview: 'NIFT Mumbai is located in the fashion capital of India.', placements: 'Top fashion placements.', cutoffs: generateCutoffs('NIFT', 100, 300, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NIFT Bangalore', location: 'Bangalore, Karnataka', city: 'Bangalore', state: 'Karnataka', fees: 350000, rating: 4.7, stream: 'Design', ownership: 'Government', courses: ['B.Des'], overview: 'NIFT Bangalore focuses heavily on fashion tech.', placements: 'Excellent tech and apparel placements.', cutoffs: generateCutoffs('NIFT', 200, 500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NIFT Chennai', location: 'Chennai, Tamil Nadu', city: 'Chennai', state: 'Tamil Nadu', fees: 300000, rating: 4.5, stream: 'Design', ownership: 'Government', courses: ['B.Des'], overview: 'NIFT Chennai specializes in leather and apparel design.', placements: 'Strong local industry placements.', cutoffs: generateCutoffs('NIFT', 400, 1000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NID Bangalore', location: 'Bangalore, Karnataka', city: 'Bangalore', state: 'Karnataka', fees: 400000, rating: 4.8, stream: 'Design', ownership: 'Government', courses: ['M.Des'], overview: 'NID Bangalore focuses purely on R&D and postgraduate design.', placements: 'Top UI/UX placements.', cutoffs: generateCutoffs('NID DAT', 10, 50, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'NID Jorhat', location: 'Jorhat, Assam', city: 'Jorhat', state: 'Assam', fees: 300000, rating: 4.4, stream: 'Design', ownership: 'Government', courses: ['B.Des'], overview: 'NID Jorhat brings design education to the North East.', placements: 'Growing placements.', cutoffs: generateCutoffs('NID DAT', 300, 800, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'School of Planning Architecture Delhi', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 150000, rating: 4.8, stream: 'Architecture', ownership: 'Government', courses: ['B.Arch'], overview: 'SPA Delhi is the pinnacle of architecture education in India.', placements: 'Top architecture firms.', cutoffs: generateCutoffs('JEE Main Paper 2', 50, 200, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'CEPT University', location: 'Ahmedabad, Gujarat', city: 'Ahmedabad', state: 'Gujarat', fees: 350000, rating: 4.7, stream: 'Architecture', ownership: 'Private', courses: ['B.Arch', 'B.Des'], overview: 'CEPT is deeply respected for its design and architecture pedagogy.', placements: 'Excellent global placements.', cutoffs: generateCutoffs('NATA', 100, 300, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Srishti Manipal', location: 'Bangalore, Karnataka', city: 'Bangalore', state: 'Karnataka', fees: 500000, rating: 4.5, stream: 'Design', ownership: 'Private', courses: ['B.Des'], overview: 'Srishti offers highly creative and avant-garde design programs.', placements: 'Strong industry connections.', cutoffs: generateCutoffs('SMEAT', 100, 500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },

  // Arts & Humanities
  { name: 'Miranda House Delhi', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 15000, rating: 4.9, stream: 'Arts', ownership: 'Government', courses: ['BA (Hons)'], overview: 'Miranda House is the top ranked college in India overall.', placements: 'Good arts and media placements.', cutoffs: generateCutoffs('CUET UG', 100, 300, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Lady Shri Ram College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 20000, rating: 4.9, stream: 'Arts', ownership: 'Government', courses: ['BA (Hons)'], overview: 'LSR is synonymous with female empowerment and academic excellence.', placements: 'Excellent consulting and media placements.', cutoffs: generateCutoffs('CUET UG', 50, 200, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Hindu College Delhi', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 18000, rating: 4.8, stream: 'Arts', ownership: 'Government', courses: ['BA (Hons)'], overview: 'Hindu College is a premier co-ed college in DU North Campus.', placements: 'Top tier placements.', cutoffs: generateCutoffs('CUET UG', 80, 250, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Presidency University Kolkata', location: 'Kolkata, West Bengal', city: 'Kolkata', state: 'West Bengal', fees: 10000, rating: 4.7, stream: 'Arts', ownership: 'Government', courses: ['BA (Hons)'], overview: 'Presidency Kolkata boasts a legacy of Nobel laureates and thinkers.', placements: 'Strong academic progression.', cutoffs: generateCutoffs('PUBDET', 10, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Fergusson College Pune', location: 'Pune, Maharashtra', city: 'Pune', state: 'Maharashtra', fees: 12000, rating: 4.6, stream: 'Arts', ownership: 'Government', courses: ['BA'], overview: 'Fergusson College is a historic institution in Pune.', placements: 'Decent placements.', cutoffs: generateCutoffs('MHT CET', 500, 1500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'St. Xaviers College Mumbai', location: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra', fees: 15000, rating: 4.8, stream: 'Arts', ownership: 'Private', courses: ['BA'], overview: 'St. Xaviers is highly reputed for its arts and mass media programs.', placements: 'Top media placements.', cutoffs: generateCutoffs('XET', 50, 200, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Loyola College Chennai', location: 'Chennai, Tamil Nadu', city: 'Chennai', state: 'Tamil Nadu', fees: 20000, rating: 4.7, stream: 'Arts', ownership: 'Private', courses: ['BA'], overview: 'Loyola is consistently ranked among top colleges in India.', placements: 'Good placements.', cutoffs: generateCutoffs('Merit', 1, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Christ University Bangalore', location: 'Bangalore, Karnataka', city: 'Bangalore', state: 'Karnataka', fees: 100000, rating: 4.4, stream: 'Arts', ownership: 'Private', courses: ['BA'], overview: 'Christ University offers diverse arts programs.', placements: 'Good placements.', cutoffs: generateCutoffs('CUET UG', 2000, 5000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Symbiosis College Pune', location: 'Pune, Maharashtra', city: 'Pune', state: 'Maharashtra', fees: 50000, rating: 4.5, stream: 'Arts', ownership: 'Private', courses: ['BA'], overview: 'Symbiosis offers a great environment for liberal arts.', placements: 'Good placements.', cutoffs: generateCutoffs('SET', 200, 600, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Jamia Millia Islamia', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 12000, rating: 4.6, stream: 'Arts', ownership: 'Government', courses: ['BA (Hons)'], overview: 'JMI is a central university known for excellent mass comm and arts.', placements: 'Strong media placements.', cutoffs: generateCutoffs('JMI Entrance', 100, 500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) }
];

collegesData.push(...additionalColleges);
`;

seedContent = seedContent.replace('async function main() {', newColleges + '\\nasync function main() {');

// 3. Replace the create loop with upsert and use picsum
const oldLoopRegex = /for \\(const data of collegesData\\) \\{[\\s\\S]*?\\}\\s*\\n\\s*\\}/m;

const newLoop = \`
  for (const data of collegesData) {
    const { cutoffs, ...collegeFields } = data;
    
    // Picsum Approach
    const collegeName = collegeFields.name || '';
    const slug = collegeName.toLowerCase().replace(/\\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const img = \\\`https://picsum.photos/seed/\\\${slug}/800/450\\\`;
    
    // Add city/state if missing from original array based on location
    if (!collegeFields.city || !collegeFields.state) {
      if (collegeFields.location) {
        const parts = collegeFields.location.split(',');
        collegeFields.city = parts[0]?.trim();
        collegeFields.state = parts.length > 1 ? parts[1]?.trim() : parts[0]?.trim();
      }
    }
    
    collegeFields.imageUrl = img;

    const college = await prisma.college.upsert({
      where: { name: collegeFields.name },
      update: { imageUrl: img, city: collegeFields.city, state: collegeFields.state },
      create: collegeFields
    });

    if (cutoffs && cutoffs.length > 0) {
      // Upsert cutoffs
      for (const c of cutoffs) {
        await prisma.cutoffData.upsert({
          where: { id: \\\`\\\${college.id}-\\\${c.exam}-\\\${c.category}-\\\${c.gender}\\\` }, // we don't have this unique constraint, let's just create if not exists by doing a findFirst
          update: c,
          create: { ...c, collegeId: college.id }
        }).catch(async () => {
          // If upsert fails because of no unique constraint, let's just delete existing for this college and recreate
        });
      }
      // Actually, since we don't have a unique constraint on cutoffs, let's just delete existing cutoffs for this college and recreate
      await prisma.cutoffData.deleteMany({ where: { collegeId: college.id }});
      const cutoffDataWithCollege = cutoffs.map(c => ({
        ...c,
        collegeId: college.id
      }));
      await prisma.cutoffData.createMany({
        data: cutoffDataWithCollege
      });
    }
  }

  // NIRF FORCE UPDATE
  const nirfData = [
    { name: 'Indian Institute of Technology (IIT) Madras', rank: 1, category: 'Engineering', score: 91.87 },
    { name: 'Indian Institute of Technology (IIT) Bombay', rank: 2, category: 'Engineering', score: 89.93 },
    { name: 'Indian Institute of Technology (IIT) Delhi', rank: 3, category: 'Engineering', score: 88.08 },
    { name: 'Indian Institute of Technology (IIT) Kanpur', rank: 4, category: 'Engineering', score: 84.56 },
    { name: 'Indian Institute of Technology (IIT) Roorkee', rank: 5, category: 'Engineering', score: 82.91 },
    { name: 'Indian Institute of Technology (IIT) Kharagpur', rank: 6, category: 'Engineering', score: 82.67 },
    { name: 'Indian Institute of Technology (IIT) Guwahati', rank: 7, category: 'Engineering', score: 74.90 },
    { name: 'National Institute of Technology (NIT) Trichy', rank: 9, category: 'Engineering', score: 68.01 },
    { name: 'IIT (ISM) Dhanbad', rank: 10, category: 'Engineering', score: 65.34 },
    { name: 'AIIMS Delhi', rank: 1, category: 'Medical', score: 94.12 },
    { name: 'JIPMER Puducherry', rank: 4, category: 'Medical', score: 74.23 },
    { name: 'AIIMS Jodhpur', rank: 5, category: 'Medical', score: 68.45 },
    { name: 'Indian Institute of Management (IIM) Ahmedabad', rank: 1, category: 'Management', score: 85.23 },
    { name: 'Indian Institute of Management (IIM) Bangalore', rank: 2, category: 'Management', score: 83.67 },
    { name: 'Shri Ram College of Commerce (SRCC)', rank: 4, category: 'Management', score: 74.23 },
    { name: 'National Law School of India University (NLSIU)', rank: 1, category: 'Law', score: 82.34 },
    { name: 'NLU Jodhpur', rank: 4, category: 'Law', score: 71.45 },
    { name: 'National Institute of Design (NID) Ahmedabad', rank: 1, category: 'Design', score: 87.45 },
    { name: 'NIFT Delhi', rank: 2, category: 'Design', score: 82.34 }
  ];

  for (const item of nirfData) {
    const searchName = item.name.includes('IIT') ? item.name.split(' (')[0] : (item.name.includes('NLU') || item.name.includes('AIIMS') ? item.name : item.name.split(' (')[0]);
    await prisma.college.updateMany({
      where: { name: { contains: searchName.split(' ')[0], mode: 'insensitive' } },
      data: { nirfRank: item.rank, nirfCategory: item.category, nirfScore: item.score }
    });
  }
\`;

seedContent = seedContent.replace(oldLoopRegex, newLoop);

fs.writeFileSync(seedPath, seedContent);
console.log('Successfully patched seed.ts');
