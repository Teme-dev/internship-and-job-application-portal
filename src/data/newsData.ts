import { NewsPost } from '../types';

export const mockNewsPosts: NewsPost[] = [
  {
    id: 'news-001',
    title: 'Student Union President Election 2024 Results',
    titleAm: 'የ2024 የተማሪዎች ማህበር ፕሬዚደንት ምርጫ ውጤት',
    description: 'The results of the highly anticipated Student Union President Election 2024 have been announced.',
    descriptionAm: 'በጣም የሚጠበቀው የ2024 የተማሪዎች ማህበር ፕሬዚደንት ምርጫ ውጤት ተገለጸ።',
    content: 'After a week-long voting period, we are pleased to announce that Hewan Tadesse has been elected as the new Student Union President with 4,523 votes (52.9% of total votes). The election saw a record turnout of 8,547 students participating in the democratic process. Hewan\'s platform focused on student welfare, academic excellence, and campus infrastructure improvements. She will officially take office on March 1st, 2024.',
    contentAm: 'ከአንድ ሳምንት የሚቆይ የምርጫ ጊዜ በኋላ፣ ሔዋን ታደሰ በ4,523 ድምጽ (ከጠቅላላ ድምጽ 52.9%) አዲሷ የተማሪዎች ማህበር ፕሬዚደንት መመረጧን በደስታ እናስታውቃለን። ምርጫው 8,547 ተማሪዎች በዲሞክራሲያዊ ሂደት በመሳተፍ ሪከርድ ተሳትፎ አሳይቷል። የሔዋን የምርጫ መግለጫ በተማሪ ደህንነት፣ የአካዳሚክ ምርጥነት እና የካምፓስ መሠረተ ልማት ማሻሻያ ላይ ያተኮረ ነበር። በመጋቢት 1፣ 2024 በይፋ ስልጣን ትረከባለች።',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'news',
    status: 'published',
    publishedAt: new Date('2024-02-08'),
    createdAt: new Date('2024-02-08'),
    updatedAt: new Date('2024-02-08'),
    authorId: 'admin-001',
    authorName: 'Student Union Admin',
    tags: ['election', 'president', 'results'],
    featured: true
  },
  {
    id: 'event-001',
    title: 'Annual Cultural Festival 2024',
    titleAm: 'ዓመታዊ የባህል ፌስቲቫል 2024',
    description: 'Join us for the biggest cultural celebration of the year featuring performances, exhibitions, and competitions.',
    descriptionAm: 'የዓመቱ ትልቁ የባህል በዓል ትርኢቶች፣ ኤግዚቢሽኖች እና ውድድሮች ያሉበት ይሳተፉ።',
    content: 'The Annual Cultural Festival 2024 will take place from March 15-17, 2024, at the Main Campus. This three-day celebration will showcase the rich cultural diversity of our student body through traditional dances, music performances, art exhibitions, and food festivals. Registration is now open for participants and volunteers. Don\'t miss this opportunity to celebrate our heritage and connect with fellow students from different backgrounds.',
    contentAm: 'ዓመታዊ የባህል ፌስቲቫል 2024 ከመጋቢት 15-17፣ 2024 በዋና ካምፓስ ይካሄዳል። ይህ የሦስት ቀን በዓል የተማሪዎቻችንን ሀብታም የባህል ልዩነት በባህላዊ ዳንሶች፣ የሙዚቃ ትርኢቶች፣ የጥበብ ኤግዚቢሽኖች እና የምግብ ፌስቲቫሎች ያሳያል። ለተሳታፊዎች እና ለበጎ ፈቃደኞች ምዝገባ ተከፍቷል። የእኛን ቅርስ ለማክበር እና ከተለያዩ ዳራ ካሉ ተማሪዎች ጋር ለመገናኘት ይህንን እድል አያምልጡ።',
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'event',
    status: 'published',
    publishedAt: new Date('2024-02-05'),
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-05'),
    authorId: 'admin-002',
    authorName: 'Cultural Affairs',
    tags: ['festival', 'culture', 'event'],
    featured: true
  },
  {
    id: 'announcement-001',
    title: 'New Club Registration Guidelines',
    titleAm: 'አዲስ የክለብ ምዝገባ መመሪያዎች',
    description: 'Updated guidelines for student club registration and approval process.',
    descriptionAm: 'የተማሪ ክለብ ምዝገባ እና ማጽደቅ ሂደት የተዘመኑ መመሪያዎች።',
    content: 'We have updated our club registration guidelines to streamline the approval process and ensure all student organizations meet our standards. Key changes include: minimum 15 founding members (increased from 10), mandatory faculty advisor, detailed constitution submission, and quarterly activity reports. All existing clubs must comply with new guidelines by April 1st, 2024. New applications will be processed under the updated criteria starting immediately.',
    contentAm: 'የማጽደቅ ሂደቱን ለማቀላጠፍ እና ሁሉም የተማሪ ድርጅቶች መስፈርቶቻችንን እንዲያሟሉ ለማድረግ የክለብ ምዝገባ መመሪያዎቻችንን አዘምነናል። ዋና ዋና ለውጦች፡ ቢያንስ 15 መስራች አባላት (ከ10 ጨምሯል)፣ የግዴታ የፋኩልቲ አማካሪ፣ ዝርዝር ሕገ መንግሥት አቅራቢ እና ሩብ ዓመታዊ የእንቅስቃሴ ሪፖርቶች። ሁሉም ያሉ ክለቦች በሚያዝያ 1፣ 2024 አዲሶቹን መመሪያዎች ማክበር አለባቸው። አዲስ ማመልከቻዎች ወዲያውኑ በተዘመነው መስፈርት ይሰራሉ።',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'announcement',
    status: 'published',
    publishedAt: new Date('2024-02-01'),
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
    authorId: 'admin-003',
    authorName: 'Clubs & Associations',
    tags: ['clubs', 'registration', 'guidelines'],
    featured: false
  }
];

export const getNewsPosts = (category?: string, featured?: boolean): NewsPost[] => {
  let filtered = mockNewsPosts.filter(post => post.status === 'published');
  
  if (category) {
    filtered = filtered.filter(post => post.category === category);
  }
  
  if (featured !== undefined) {
    filtered = filtered.filter(post => post.featured === featured);
  }
  
  return filtered.sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime());
};

export const getFeaturedPosts = (): NewsPost[] => {
  return getNewsPosts(undefined, true).slice(0, 3);
};

export const getLatestPosts = (limit: number = 5): NewsPost[] => {
  return getNewsPosts().slice(0, limit);
};