const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const generateCutoffs = (exam: string, baseOpen: number, baseClose: number, year: number, multipliers: any) => {
  const cutoffs: any[] = [];
  const categories = ['General', 'EWS', 'OBC-NCL', 'SC', 'ST', 'PwD'];
  const genders = ['Neutral', 'Female'];

  categories.forEach(category => {
    genders.forEach(gender => {
      let catMult = 1;
      if (category === 'EWS') catMult = multipliers.ews || 1.2;
      if (category === 'OBC-NCL') catMult = multipliers.obc || 1.5;
      if (category === 'SC') catMult = multipliers.sc || 3;
      if (category === 'ST') catMult = multipliers.st || 4;
      if (category === 'PwD') catMult = multipliers.pwd || 8;

      let genMult = gender === 'Female' ? 1.2 : 1;
      let finalMult = catMult * genMult;

      cutoffs.push({
        exam,
        year,
        category,
        gender,
        openRank: Math.round(baseOpen * finalMult),
        closeRank: Math.round(baseClose * finalMult)
      });
    });
  });
  return cutoffs;
};

// Unique real image IDs for different categories
const engImages = [
  '1541339907198-e08756dedf3f', '1562774053710-4c5b36e4f3a7', '1592289667793-1b20fb9ed3da',
  '1523050854058-8df90110c9f1', '1590403328475-47e9ce494109', '1546410531-36ebab58ac50',
  '1522202176988-66273c2fd55f', '1498243691581-b145c3f54a5a', '1564981797816-1043664bf78d',
  '1491841550275-ad7854e35ca6', '1610419208038-f91ec4d9aee3', '1580862080068-d05ea581e22f',
  '1601007421111-e63d3957eb6a', '1587654780228-659c6ab6d660', '1584820927598-a37a89849221',
  '1566378246598-5b11a0d486cc', '1599305090598-fe179d501227', '1591122248557-4148e6c4bf97',
  '1581093450021-4a73f119d66c', '1525926476840-02298de3e498', '1519452399222-38605c4d0a92',
  '1607567839352-09fb93d18386', '1576495199011-1a660a92f026', '1523240875995-c6a9926c4f00'
];

const medImages = [
  '1538108149393-fbbd8142b10a', '1519494026892-80bbd2d6fd0d', '1584820927598-a37a89849221',
  '1581056797141-8b29df99a13b', '1579684385127-1ef15d508118', '1576091160550-2173160e927c',
  '1516549655169-df83a0774514', '1519494155333-2283e5a59d8c', '1519494080410-f9aa76cb4283'
];

const comImages = [
  '1524901548318-7b9612c6a0b9', '1523580494844-071345d5a11d', '1523240875995-c6a9926c4f00',
  '1523050854058-8df90110c9f1', '1498243691581-b145c3f54a5a', '1564981797816-1043664bf78d',
  '1491841550275-ad7854e35ca6', '1610419208038-f91ec4d9aee3'
];

const artsImages = [
  '1525926476840-02298de3e498', '1519452399222-38605c4d0a92', '1607567839352-09fb93d18386',
  '1576495199011-1a660a92f026', '1523240875995-c6a9926c4f00', '1562774053710-4c5b36e4f3a7',
  '1546410531-36ebab58ac50', '1522202176988-66273c2fd55f'
];

const getImg = (category: string, index: number) => {
  let arr: string[];
  if (category === 'Engineering') arr = engImages;
  else if (category === 'Medical') arr = medImages;
  else if (category === 'Commerce') arr = comImages;
  else arr = artsImages;
  
  const id = arr[index % arr.length];
  return `https://images.unsplash.com/photo-${id}?w=800&h=400&fit=crop`;
}

const collegesData: any[] = [
  // ENGINEERING (NIRF Data matching user request)
  {
    name: 'Indian Institute of Technology (IIT) Madras',
    location: 'Chennai, Tamil Nadu',
    fees: 850000, rating: 4.9,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 1, nirfCategory: 'Engineering', nirfScore: 91.87,
    hostelAvailable: true, hostelFees: 120000, campusSize: 617,
    acceptanceRate: 1.5,
    avgPackage: 21.48, highestPackage: 198, medianPackage: 17, placementPercent: 95,
    topRecruiters: ['Microsoft', 'Google', 'Apple', 'Jane Street'],
    courses: ['B.Tech Computer Science', 'B.Tech Electrical', 'B.Tech Mechanical'],
    overview: 'IIT Madras is recognized globally for its excellence in technical education, basic and applied research, innovation, entrepreneurship and industrial consultancy. It consistently ranks #1 in the NIRF Engineering category and boasts a massive, lush green campus in the heart of Chennai.',
    placements: 'Outstanding placement records with top global tech giants.',
    cutoffs: generateCutoffs('JEE Advanced', 50, 150, 2024, { ews: 1.1, obc: 1.4, sc: 2.5, st: 3.5, pwd: 6 })
  },
  {
    name: 'Indian Institute of Technology (IIT) Bombay',
    location: 'Mumbai, Maharashtra',
    fees: 900000, rating: 4.9,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 2, nirfCategory: 'Engineering', nirfScore: 89.93,
    hostelAvailable: true, hostelFees: 130000, campusSize: 550,
    acceptanceRate: 1.2,
    avgPackage: 21.82, highestPackage: 367, medianPackage: 19.6, placementPercent: 96,
    topRecruiters: ['Optiver', 'Uber', 'Rubrik', 'Sony Japan'],
    courses: ['B.Tech Computer Science', 'B.Tech Electrical', 'B.Tech Aerospace'],
    overview: 'IIT Bombay is a worldwide recognized institute for engineering education and research. Situated in Powai, Mumbai, the campus offers an unparalleled ecosystem for deep-tech startups and cutting-edge academic exploration.',
    placements: 'Highest domestic and international packages among engineering institutes.',
    cutoffs: generateCutoffs('JEE Advanced', 10, 60, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Technology (IIT) Delhi',
    location: 'New Delhi, Delhi',
    fees: 875000, rating: 4.8,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 3, nirfCategory: 'Engineering', nirfScore: 88.08,
    hostelAvailable: true, hostelFees: 125000, campusSize: 320,
    acceptanceRate: 1.4,
    avgPackage: 20.5, highestPackage: 200, medianPackage: 18, placementPercent: 94,
    topRecruiters: ['Microsoft', 'Goldman Sachs', 'Tower Research'],
    courses: ['B.Tech Computer Science', 'B.Tech Mathematics & Computing'],
    overview: 'IIT Delhi provides a rigorous academic environment surrounded by the historic monuments of Hauz Khas. It is heavily focused on research and has produced numerous successful unicorns in the Indian startup ecosystem.',
    placements: 'Excellent placements in HFTs and top product companies.',
    cutoffs: generateCutoffs('JEE Advanced', 80, 110, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Technology (IIT) Kanpur',
    location: 'Kanpur, Uttar Pradesh',
    fees: 850000, rating: 4.8,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 4, nirfCategory: 'Engineering', nirfScore: 84.56,
    hostelAvailable: true, hostelFees: 110000, campusSize: 1055,
    acceptanceRate: 1.6,
    avgPackage: 22.0, highestPackage: 190, medianPackage: 19, placementPercent: 93,
    topRecruiters: ['Google', 'Jane Street', 'Samsung', 'Oracle'],
    courses: ['B.Tech Computer Science', 'B.Tech Electrical'],
    overview: 'IIT Kanpur is renowned for its intense academic curriculum and sprawling 1055-acre campus. It has a strong legacy in computer science and aerospace engineering, fostering a tight-knit residential community.',
    placements: 'Strong presence of quantitative trading firms and core engineering companies.',
    cutoffs: generateCutoffs('JEE Advanced', 150, 250, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Technology (IIT) Roorkee',
    location: 'Roorkee, Uttarakhand',
    fees: 860000, rating: 4.7,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 5, nirfCategory: 'Engineering', nirfScore: 82.91,
    hostelAvailable: true, hostelFees: 115000, campusSize: 365,
    acceptanceRate: 1.8,
    avgPackage: 18.5, highestPackage: 130, medianPackage: 16, placementPercent: 90,
    topRecruiters: ['Amazon', 'Flipkart', 'Cisco'],
    courses: ['B.Tech Computer Science', 'B.Tech Civil'],
    overview: 'IIT Roorkee, formerly the University of Roorkee, is the oldest engineering institution in India. It beautifully blends historic British architecture with modern, state-of-the-art research laboratories.',
    placements: 'Consistent placements across software, finance, and core sectors.',
    cutoffs: generateCutoffs('JEE Advanced', 300, 450, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Technology (IIT) Kharagpur',
    location: 'Kharagpur, West Bengal',
    fees: 880000, rating: 4.7,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 6, nirfCategory: 'Engineering', nirfScore: 82.67,
    hostelAvailable: true, hostelFees: 105000, campusSize: 2100,
    acceptanceRate: 2.0,
    avgPackage: 19.0, highestPackage: 240, medianPackage: 16.5, placementPercent: 92,
    topRecruiters: ['Qualcomm', 'Intel', 'Bain & Co'],
    courses: ['B.Tech Computer Science', 'B.Tech Mechanical'],
    overview: 'IIT Kharagpur is the first IIT to be established and features a colossal 2,100-acre campus. It offers the widest variety of engineering and interdisciplinary degrees among all IITs.',
    placements: 'Massive placement drives with hundreds of companies participating annually.',
    cutoffs: generateCutoffs('JEE Advanced', 250, 300, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Technology (IIT) Guwahati',
    location: 'Guwahati, Assam',
    fees: 850000, rating: 4.6,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 7, nirfCategory: 'Engineering', nirfScore: 74.90,
    hostelAvailable: true, hostelFees: 110000, campusSize: 700,
    acceptanceRate: 2.2,
    avgPackage: 21.0, highestPackage: 120, medianPackage: 18.5, placementPercent: 88,
    topRecruiters: ['Microsoft', 'Google', 'Schlumberger'],
    courses: ['B.Tech Computer Science', 'B.Tech Mathematics'],
    overview: 'IIT Guwahati is known for having one of the most beautiful and scenic campuses in India, nestled along the banks of the Brahmaputra River. It is rapidly ascending in global university rankings.',
    placements: 'Excellent tech placements with growing opportunities in design and consulting.',
    cutoffs: generateCutoffs('JEE Advanced', 500, 600, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Technology (IIT) Hyderabad',
    location: 'Hyderabad, Telangana',
    fees: 900000, rating: 4.5,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 8, nirfCategory: 'Engineering', nirfScore: 69.60,
    hostelAvailable: true, hostelFees: 115000, campusSize: 576,
    acceptanceRate: 2.5,
    avgPackage: 20.0, highestPackage: 65, medianPackage: 17, placementPercent: 85,
    topRecruiters: ['TSMC', 'Suzuki', 'Amazon'],
    courses: ['B.Tech Computer Science', 'B.Tech AI'],
    overview: 'IIT Hyderabad is a new-generation IIT that has quickly established itself as a premier research hub. It features striking modern architecture and unique interdisciplinary programs like Artificial Intelligence.',
    placements: 'Strong ties with Japanese firms and top tech companies in Hyderabad.',
    cutoffs: generateCutoffs('JEE Advanced', 600, 700, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'National Institute of Technology (NIT) Trichy',
    location: 'Tiruchirappalli, Tamil Nadu',
    fees: 550000, rating: 4.6,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 9, nirfCategory: 'Engineering', nirfScore: 68.01,
    hostelAvailable: true, hostelFees: 900000, campusSize: 800,
    acceptanceRate: 3.5,
    avgPackage: 12.0, highestPackage: 55, medianPackage: 10, placementPercent: 90,
    topRecruiters: ['Morgan Stanley', 'Amazon', 'Tata Steel'],
    courses: ['B.Tech Computer Science', 'B.Tech Production'],
    overview: 'NIT Trichy is the crown jewel of the NIT system, consistently ranked as the best NIT in the country. It boasts excellent academic rigor and a diverse, active student community on its vast campus.',
    placements: 'Phenomenal core engineering and software placements.',
    cutoffs: generateCutoffs('JEE Main', 1000, 1500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Technology (ISM) Dhanbad',
    location: 'Dhanbad, Jharkhand',
    fees: 850000, rating: 4.4,
    stream: 'Engineering', ownership: 'Government',
    nirfRank: 10, nirfCategory: 'Engineering', nirfScore: 65.34,
    hostelAvailable: true, hostelFees: 95000, campusSize: 393,
    acceptanceRate: 2.8,
    avgPackage: 17.5, highestPackage: 50, medianPackage: 15, placementPercent: 82,
    topRecruiters: ['ONGC', 'Coal India', 'Google'],
    courses: ['B.Tech Mining', 'B.Tech Petroleum', 'B.Tech Computer Science'],
    overview: 'IIT (ISM) Dhanbad, originally established to serve the mining industry, is now a full-fledged IIT. It retains its global dominance in Earth Sciences while expanding rapidly into Computer Science and Electronics.',
    placements: 'Unmatched placements in PSUs, Mining, and emerging tech sectors.',
    cutoffs: generateCutoffs('JEE Advanced', 2500, 3500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  
  // MEDICAL
  {
    name: 'All India Institute of Medical Sciences (AIIMS) Delhi',
    location: 'New Delhi, Delhi',
    fees: 6000, rating: 5.0,
    stream: 'Medical', ownership: 'Government',
    nirfRank: 1, nirfCategory: 'Medical', nirfScore: 94.12,
    hostelAvailable: true, hostelFees: 15000, campusSize: 115,
    acceptanceRate: 0.1,
    avgPackage: 12.0, highestPackage: 25, medianPackage: 10, placementPercent: 100,
    topRecruiters: ['AIIMS', 'Fortis', 'Max Healthcare'],
    courses: ['MBBS', 'BSc Nursing'],
    overview: 'AIIMS Delhi is the pinnacle of medical education and research in India. Securing a seat here is the dream of every medical aspirant, offering world-class clinical exposure and highly subsidized education.',
    placements: '100% placement rate in top hospitals and postgraduate programs globally.',
    cutoffs: generateCutoffs('NEET UG', 1, 55, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'PGIMER Chandigarh',
    location: 'Chandigarh',
    fees: 15000, rating: 4.8,
    stream: 'Medical', ownership: 'Government',
    nirfRank: 2, nirfCategory: 'Medical', nirfScore: 81.43,
    hostelAvailable: true, hostelFees: 25000, campusSize: 277,
    acceptanceRate: 0.5,
    avgPackage: 10.0, highestPackage: 20, medianPackage: 9, placementPercent: 100,
    topRecruiters: ['PGIMER', 'Apollo Hospitals'],
    courses: ['MD', 'MS', 'BSc Paramedical'],
    overview: 'PGIMER Chandigarh is a premier medical and research institution dedicated entirely to postgraduate medical education and specialized clinical training. It offers top-tier facilities for cutting-edge medical research.',
    placements: 'Graduates are highly sought after by top healthcare providers worldwide.',
    cutoffs: generateCutoffs('NEET PG', 10, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Christian Medical College (CMC) Vellore',
    location: 'Vellore, Tamil Nadu',
    fees: 150000, rating: 4.8,
    stream: 'Medical', ownership: 'Private',
    nirfRank: 3, nirfCategory: 'Medical', nirfScore: 77.89,
    hostelAvailable: true, hostelFees: 45000, campusSize: 200,
    acceptanceRate: 0.8,
    avgPackage: 8.0, highestPackage: 15, medianPackage: 7.5, placementPercent: 100,
    topRecruiters: ['Mission Hospitals', 'CMC'],
    courses: ['MBBS', 'BSc Nursing'],
    overview: 'CMC Vellore is one of the most highly regarded private medical colleges in India, known for its emphasis on compassionate healthcare and service. The institution has a rich heritage of clinical excellence.',
    placements: 'Excellent clinical skills lead to high placement rates across India and abroad.',
    cutoffs: generateCutoffs('NEET UG', 100, 500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'JIPMER Puducherry',
    location: 'Puducherry',
    fees: 12000, rating: 4.7,
    stream: 'Medical', ownership: 'Government',
    nirfRank: 4, nirfCategory: 'Medical', nirfScore: 74.23,
    hostelAvailable: true, hostelFees: 18000, campusSize: 195,
    acceptanceRate: 0.4,
    avgPackage: 11.0, highestPackage: 22, medianPackage: 10, placementPercent: 100,
    topRecruiters: ['JIPMER', 'Government Hospitals'],
    courses: ['MBBS', 'MD'],
    overview: 'JIPMER is a prestigious national institute located in the serene coastal city of Puducherry. It provides completely free medical treatment to the poor and rigorous academic training to its students.',
    placements: 'Highly esteemed graduates rapidly fill top roles in Indian healthcare.',
    cutoffs: generateCutoffs('NEET UG', 50, 300, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'AIIMS Jodhpur',
    location: 'Jodhpur, Rajasthan',
    fees: 6000, rating: 4.6,
    stream: 'Medical', ownership: 'Government',
    nirfRank: 5, nirfCategory: 'Medical', nirfScore: 68.45,
    hostelAvailable: true, hostelFees: 15000, campusSize: 150,
    acceptanceRate: 0.5,
    avgPackage: 10.0, highestPackage: 20, medianPackage: 9, placementPercent: 100,
    topRecruiters: ['AIIMS', 'Private Hospitals'],
    courses: ['MBBS', 'BSc Nursing'],
    overview: 'AIIMS Jodhpur is one of the six new AIIMS established in 2012. It has quickly risen to prominence with its modern infrastructure, excellent faculty, and highly competitive student cohort.',
    placements: 'Outstanding postgraduate selections and clinical placements.',
    cutoffs: generateCutoffs('NEET UG', 200, 500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },

  // COMMERCE
  {
    name: 'Indian Institute of Management (IIM) Ahmedabad',
    location: 'Ahmedabad, Gujarat',
    fees: 2500000, rating: 4.9,
    stream: 'Commerce', ownership: 'Government',
    nirfRank: 1, nirfCategory: 'Management', nirfScore: 85.23,
    hostelAvailable: true, hostelFees: 200000, campusSize: 102,
    acceptanceRate: 0.2,
    avgPackage: 32.8, highestPackage: 115, medianPackage: 31, placementPercent: 100,
    topRecruiters: ['McKinsey', 'BCG', 'Goldman Sachs'],
    courses: ['MBA (PGP)', 'FABM'],
    overview: 'IIM Ahmedabad is the undisputed leader in management education in India. Renowned for its rigorous case-study methodology, it develops the top corporate leaders and entrepreneurs of the country.',
    placements: 'Unparalleled placements in Management Consulting, Investment Banking, and PE.',
    cutoffs: generateCutoffs('CAT', 1, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Management (IIM) Bangalore',
    location: 'Bangalore, Karnataka',
    fees: 2450000, rating: 4.9,
    stream: 'Commerce', ownership: 'Government',
    nirfRank: 2, nirfCategory: 'Management', nirfScore: 83.67,
    hostelAvailable: true, hostelFees: 190000, campusSize: 100,
    acceptanceRate: 0.3,
    avgPackage: 33.8, highestPackage: 120, medianPackage: 31.2, placementPercent: 100,
    topRecruiters: ['Bain & Co', 'Amazon', 'Microsoft'],
    courses: ['MBA (PGP)', 'PGPBA'],
    overview: 'IIM Bangalore features a stunning stone architecture campus in the IT capital of India. It has incredibly strong industry linkages and is highly preferred by top tech and consulting firms.',
    placements: 'Exceptional placements with a heavy skew towards Strategy Consulting and Tech PM roles.',
    cutoffs: generateCutoffs('CAT', 10, 150, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Indian Institute of Management (IIM) Calcutta',
    location: 'Kolkata, West Bengal',
    fees: 2500000, rating: 4.8,
    stream: 'Commerce', ownership: 'Government',
    nirfRank: 3, nirfCategory: 'Management', nirfScore: 81.45,
    hostelAvailable: true, hostelFees: 180000, campusSize: 135,
    acceptanceRate: 0.3,
    avgPackage: 34.2, highestPackage: 130, medianPackage: 31, placementPercent: 100,
    topRecruiters: ['JP Morgan', 'Barclays', 'McKinsey'],
    courses: ['MBA (PGP)'],
    overview: 'IIM Calcutta is the oldest IIM and is famously known as the "Finance Campus of India". Its quantitative focus makes it the top choice for elite Investment Banks and Private Equity funds.',
    placements: 'Dominates the Indian b-school landscape for Front-end Investment Banking roles.',
    cutoffs: generateCutoffs('CAT', 20, 200, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Shri Ram College of Commerce (SRCC)',
    location: 'New Delhi, Delhi',
    fees: 30000, rating: 4.8,
    stream: 'Commerce', ownership: 'Government',
    nirfRank: 4, nirfCategory: 'College', nirfScore: 74.23,
    hostelAvailable: true, hostelFees: 50000, campusSize: 16,
    acceptanceRate: 1.0,
    avgPackage: 10.5, highestPackage: 35, medianPackage: 9, placementPercent: 85,
    topRecruiters: ['Deloitte', 'EY', 'KPMG', 'LEK Consulting'],
    courses: ['B.Com (Hons)', 'BA Economics (Hons)'],
    overview: 'SRCC is the most prestigious undergraduate college for commerce and economics in India, affiliated with Delhi University. It attracts the brightest minds from across the country.',
    placements: 'Stellar undergraduate placements in Big 4 accounting and boutique consulting.',
    cutoffs: generateCutoffs('CUET UG', 100, 500, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'Christ University',
    location: 'Bangalore, Karnataka',
    fees: 180000, rating: 4.3,
    stream: 'Commerce', ownership: 'Private',
    nirfRank: 5, nirfCategory: 'College', nirfScore: 68.91,
    hostelAvailable: true, hostelFees: 80000, campusSize: 25,
    acceptanceRate: 15.0,
    avgPackage: 6.5, highestPackage: 15, medianPackage: 6, placementPercent: 80,
    topRecruiters: ['TCS', 'EY', 'Goldman Sachs'],
    courses: ['BBA', 'B.Com'],
    overview: 'Christ University is a premier private institution in Bangalore, known for its strict academic discipline and vibrant campus culture. It offers robust undergraduate management programs.',
    placements: 'Strong corporate connections ensure high placement volumes.',
    cutoffs: generateCutoffs('CUET UG', 2000, 5000, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },

  // LAW
  {
    name: 'National Law School of India University (NLSIU)',
    location: 'Bangalore, Karnataka',
    fees: 320000, rating: 4.9,
    stream: 'Law', ownership: 'Government',
    nirfRank: 1, nirfCategory: 'Law', nirfScore: 82.34,
    hostelAvailable: true, hostelFees: 60000, campusSize: 23,
    acceptanceRate: 2.0,
    avgPackage: 16.0, highestPackage: 30, medianPackage: 15, placementPercent: 95,
    topRecruiters: ['Cyril Amarchand Mangaldas', 'Khaitan & Co', 'Trilegal'],
    courses: ['BA LLB (Hons)', 'LLM'],
    overview: 'NLSIU Bangalore is the Harvard of legal education in India. Established in 1986, it pioneered the five-year integrated law degree and produces top-tier corporate lawyers and civil servants.',
    placements: '100% placement for students opting for corporate law firms (Day Zero placements).',
    cutoffs: generateCutoffs('CLAT', 1, 110, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'National Law University (NLU) Delhi',
    location: 'New Delhi, Delhi',
    fees: 300000, rating: 4.8,
    stream: 'Law', ownership: 'Government',
    nirfRank: 2, nirfCategory: 'Law', nirfScore: 79.56,
    hostelAvailable: true, hostelFees: 55000, campusSize: 12,
    acceptanceRate: 2.5,
    avgPackage: 15.0, highestPackage: 25, medianPackage: 14, placementPercent: 90,
    topRecruiters: ['Shardul Amarchand Mangaldas', 'AZB & Partners'],
    courses: ['BA LLB (Hons)'],
    overview: 'NLU Delhi conducts its own entrance exam (AILET) and is renowned for its intense academic rigor and excellent faculty. It has rapidly become one of the most sought-after law schools in India.',
    placements: 'Excellent placements in top Tier-1 Indian law firms.',
    cutoffs: generateCutoffs('CLAT', 100, 300, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) // Note: Uses AILET irl
  },
  {
    name: 'NALSAR University of Law',
    location: 'Hyderabad, Telangana',
    fees: 310000, rating: 4.8,
    stream: 'Law', ownership: 'Government',
    nirfRank: 3, nirfCategory: 'Law', nirfScore: 77.23,
    hostelAvailable: true, hostelFees: 60000, campusSize: 55,
    acceptanceRate: 3.0,
    avgPackage: 15.5, highestPackage: 28, medianPackage: 14.5, placementPercent: 92,
    topRecruiters: ['Luthra & Luthra', 'Trilegal'],
    courses: ['BA LLB (Hons)'],
    overview: 'NALSAR is highly esteemed for its progressive campus culture, diverse curriculum, and strong alumni network. Its campus on the outskirts of Hyderabad provides a perfect academic retreat.',
    placements: 'Strong recruitment from domestic law firms and international in-house counsel roles.',
    cutoffs: generateCutoffs('CLAT', 100, 200, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },

  // DESIGN
  {
    name: 'National Institute of Design (NID) Ahmedabad',
    location: 'Ahmedabad, Gujarat',
    fees: 400000, rating: 4.9,
    stream: 'Design', ownership: 'Government',
    nirfRank: 1, nirfCategory: 'Design', nirfScore: 87.45,
    hostelAvailable: true, hostelFees: 80000, campusSize: 15,
    acceptanceRate: 1.0,
    avgPackage: 12.0, highestPackage: 45, medianPackage: 10, placementPercent: 90,
    topRecruiters: ['Microsoft', 'Wipro', 'TCS', 'Samsung'],
    courses: ['B.Des', 'M.Des'],
    overview: 'NID Ahmedabad is internationally acclaimed as one of the finest educational and research institutions for Industrial, Communication, Textile and IT Integrated Design.',
    placements: 'High demand for UX/UI and industrial designers across tech and manufacturing sectors.',
    cutoffs: generateCutoffs('NID DAT', 1, 50, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  },
  {
    name: 'National Institute of Fashion Technology (NIFT) Delhi',
    location: 'New Delhi, Delhi',
    fees: 350000, rating: 4.7,
    stream: 'Design', ownership: 'Government',
    nirfRank: 2, nirfCategory: 'Design', nirfScore: 82.34,
    hostelAvailable: true, hostelFees: 90000, campusSize: 8,
    acceptanceRate: 2.0,
    avgPackage: 8.0, highestPackage: 20, medianPackage: 7.5, placementPercent: 85,
    topRecruiters: ['Myntra', 'Arvind Mills', 'Fabindia'],
    courses: ['B.Des Fashion Design', 'B.FTech'],
    overview: 'NIFT Delhi is the pioneering institute of fashion education in India. It has played a crucial role in bringing the Indian fashion and textile industry to the global stage.',
    placements: 'Excellent placements in apparel, retail, and e-commerce industries.',
    cutoffs: generateCutoffs('NIFT', 1, 150, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  }
];

// Add generic colleges to reach ~30 total for seed volume
for (let i = 1; i <= 20; i++) {
  const isEng = i % 2 === 0;
  const stream = isEng ? 'Engineering' : 'Commerce';
  const name = isEng ? `NIT City ${i}` : `Modern Arts & Commerce College ${i}`;
  const exam = isEng ? 'JEE Main' : 'CUET UG';
  
  collegesData.push({
    name,
    location: `City ${i}, India`,
    fees: 200000 + (i * 10000), rating: 3.5 + (i % 1.5),
    stream, ownership: i % 3 === 0 ? 'Private' : 'Government',
    nirfRank: 20 + i, nirfCategory: stream === 'Engineering' ? 'Engineering' : 'College', nirfScore: 60 - i,
    hostelAvailable: i % 2 === 0, hostelFees: 50000, campusSize: 50 + i * 2,
    acceptanceRate: 15 + i,
    avgPackage: 5 + (i % 4), highestPackage: 15 + i, medianPackage: 4 + (i % 3), placementPercent: 70 + i,
    topRecruiters: ['TCS', 'Infosys', 'Cognizant'],
    courses: isEng ? ['B.Tech CS', 'B.Tech IT'] : ['B.Com', 'BBA'],
    overview: `${name} is a renowned institution established to provide quality education in ${stream}. It features modern infrastructure and a growing alumni network across India.`,
    placements: 'Consistent placements in IT services and core sectors.',
    cutoffs: generateCutoffs(exam, 5000 * i, 8000 * i, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 })
  });
}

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
  { name: 'Jesus and Mary College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 20000, rating: 4.6, stream: 'Commerce', ownership: 'Government', courses: ['B.Com (Hons)'], overview: 'JMC is a top womens college under DU.', placements: 'Good placements.', cutoffs: generateCutoffs('CUET UG', 300, 800, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Hansraj College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 20000, rating: 4.7, stream: 'Commerce', ownership: 'Government', courses: ['B.Com (Hons)'], overview: 'Hansraj is a prestigious co-ed college in DU North Campus.', placements: 'Great placements.', cutoffs: generateCutoffs('CUET UG', 200, 600, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'Kirori Mal College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 20000, rating: 4.6, stream: 'Commerce', ownership: 'Government', courses: ['B.Com (Hons)'], overview: 'KMC offers excellent academics and drama culture.', placements: 'Good placements.', cutoffs: generateCutoffs('CUET UG', 250, 700, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
  { name: 'St. Stephens College', location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi', fees: 30000, rating: 4.9, stream: 'Commerce', ownership: 'Government', courses: ['BA Economics'], overview: 'St. Stephens is highly elite and sought after.', placements: 'Top consulting placements.', cutoffs: generateCutoffs('CUET UG', 10, 100, 2024, { ews: 1.2, obc: 1.5, sc: 3, st: 4, pwd: 8 }) },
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

async function main() {
  console.log('Clearing database...');
  // await prisma.savedComparison.deleteMany();
  // await prisma.savedCollege.deleteMany();
  // await prisma.answer.deleteMany();
  // await prisma.discussion.deleteMany();
  // await prisma.review.deleteMany();
  // await prisma.cutoffData.deleteMany();
  // await prisma.college.deleteMany();
  // await prisma.user.deleteMany();

  console.log(`Seeding ${collegesData.length} colleges with rich V2 data...`);
  
  let engCount = 0, medCount = 0, comCount = 0, artsCount = 0;

  
  for (const data of collegesData) {
    const { cutoffs, ...collegeFields } = data;
    
    const collegeName = collegeFields.name || '';
    const slug = collegeName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const img = `https://picsum.photos/seed/${slug}/800/450`;
    
    if (!collegeFields.city || !collegeFields.state) {
      if (collegeFields.location) {
        const parts = collegeFields.location.split(',');
        collegeFields.city = parts[0] ? parts[0].trim() : '';
        collegeFields.state = parts.length > 1 ? parts[1].trim() : (parts[0] ? parts[0].trim() : '');
      }
    }
    
    collegeFields.imageUrl = img;

    
    const existingCollege = await prisma.college.findFirst({ where: { name: collegeFields.name } });
    let college;
    if (existingCollege) {
      college = await prisma.college.update({
        where: { id: existingCollege.id },
        data: { ...collegeFields, imageUrl: img }
      });
    } else {
      collegeFields.imageUrl = img;
      college = await prisma.college.create({ data: collegeFields });
    }


    if (cutoffs && cutoffs.length > 0) {
      const cutoffDataWithCollege = cutoffs.map((c: any) => ({
        ...c,
        collegeId: college.id
      }));
      // Just delete all cutoffs and recreate them for the college to avoid unique constraint issues
      await prisma.cutoffData.deleteMany({ where: { collegeId: college.id }});
      await prisma.cutoffData.createMany({
        data: cutoffDataWithCollege
      });
    }

    // Insert Course data
    await prisma.course.deleteMany({ where: { collegeId: college.id }});
    const coursesToInsert = (college.courses || []).map((courseName: string) => ({
      collegeId: college.id,
      name: courseName,
      duration: courseName.includes('M.') || courseName.includes('MBA') ? '2 Years' : (courseName.includes('MBBS') || courseName.includes('BA LLB') ? '5 Years' : '4 Years'),
      feesPerYear: college.fees,
      eligibility: courseName.includes('MBA') ? 'Graduation with 50%' : '10+2 with minimum 60% marks'
    }));
    if (coursesToInsert.length > 0) {
      await prisma.course.createMany({ data: coursesToInsert });
    }
  }


  console.log('Seeding finished.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
