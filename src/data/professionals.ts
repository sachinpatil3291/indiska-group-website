export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
}

export interface Professional {
  id: string;
  name: string;
  location: string;
  city: string;
  experience: string;
  rate: string;
  rating: number;
  reviewCount: number;
  bio: string;
  shortBio: string;
  badges: string[];
  specialties: string[];
  education: string;
  categories: string[];
  employmentType: "full-time" | "part-time" | "flexible";
  image: string;
  responseTime: string;
  availability: string;
  reviews: Review[];
}

export const careCategories: string[] = [
  "Child Care",
  "Senior Care",
  "Adult Care",
  "Housekeeping",
  "Pet Care",
  "Tutoring",
];

export const professionals: Professional[] = [
  {
    id: "pro1",
    name: "Maria Gonzalez",
    location: "1245 Elm Street, Austin, TX 78701",
    city: "Austin",
    experience: "8 yrs exp",
    rate: "$22-30/hr",
    rating: 4.9,
    reviewCount: 47,
    bio: "Bilingual caregiver with over eight years of experience working with children ages 0-12. I hold a degree in Early Childhood Education and specialize in creating structured, engaging activities that promote development. My approach blends warmth with routine to help children thrive.",
    shortBio: "Experienced bilingual nanny specializing in early childhood development.",
    badges: ["Background checked", "CPR certified", "First Aid certified"],
    specialties: [
      "Infant care",
      "Toddler activities",
      "Bilingual (English/Spanish)",
      "Meal preparation",
    ],
    education: "B.A. Early Childhood Education, University of Texas at Austin",
    categories: ["Child Care"],
    employmentType: "full-time",
    image: "https://picsum.photos/seed/pro1/200/200",
    responseTime: "Responds within 1 hour",
    availability: "Mon-Fri, 7am-6pm",
    reviews: [
      {
        id: "r1a",
        author: "Jessica T.",
        rating: 5,
        date: "2026-04-10",
        text: "Maria has been incredible with our two toddlers. She plans creative activities every day and our kids absolutely adore her. Highly recommend!",
      },
      {
        id: "r1b",
        author: "David P.",
        rating: 5,
        date: "2026-03-22",
        text: "We've had Maria for over a year now and she feels like family. She's reliable, communicative, and genuinely cares about our children's well-being.",
      },
      {
        id: "r1c",
        author: "Anita R.",
        rating: 4,
        date: "2026-02-15",
        text: "Maria is great with kids and very professional. The bilingual aspect is a huge bonus for our family. Only wish she had weekend availability.",
      },
    ],
  },
  {
    id: "pro2",
    name: "James Whitfield",
    location: "782 Oakdale Avenue, Portland, OR 97205",
    city: "Portland",
    experience: "12 yrs exp",
    rate: "$28-40/hr",
    rating: 4.8,
    reviewCount: 63,
    bio: "Certified nursing assistant with twelve years of experience in senior home care. I focus on maintaining dignity and independence while ensuring safety and comfort. I have extensive experience with dementia care, mobility assistance, and medication management.",
    shortBio: "CNA with 12 years of compassionate senior home care experience.",
    badges: ["Background checked", "CPR certified", "CNA certified", "Insured"],
    specialties: [
      "Dementia care",
      "Mobility assistance",
      "Medication management",
      "Companionship",
    ],
    education: "Certified Nursing Assistant, Portland Community College",
    categories: ["Senior Care", "Adult Care"],
    employmentType: "full-time",
    image: "https://picsum.photos/seed/pro2/200/200",
    responseTime: "Responds within 2 hours",
    availability: "Mon-Sat, 6am-8pm",
    reviews: [
      {
        id: "r2a",
        author: "Karen L.",
        rating: 5,
        date: "2026-05-01",
        text: "James took care of my mother for six months and was phenomenal. He was patient, kind, and always went above and beyond. Mom looked forward to his visits every day.",
      },
      {
        id: "r2b",
        author: "Robert M.",
        rating: 5,
        date: "2026-04-12",
        text: "Finding someone trustworthy for my father's dementia care was stressful, but James made the whole process easier. He's skilled and genuinely empathetic.",
      },
      {
        id: "r2c",
        author: "Susan W.",
        rating: 4,
        date: "2026-03-05",
        text: "Very professional and dependable. James kept detailed daily logs which gave our family peace of mind. Would hire again without hesitation.",
      },
    ],
  },
  {
    id: "pro3",
    name: "Priya Sharma",
    location: "450 Magnolia Blvd, San Jose, CA 95110",
    city: "San Jose",
    experience: "5 yrs exp",
    rate: "$30-45/hr",
    rating: 4.7,
    reviewCount: 31,
    bio: "Former software engineer turned full-time tutor with a passion for making STEM subjects accessible and fun. I work with students from elementary through high school and tailor my approach to each learner's pace and style. I also offer test prep for SAT and AP exams.",
    shortBio: "STEM tutor and former engineer helping K-12 students excel in math and science.",
    badges: ["Background checked", "Degree verified"],
    specialties: [
      "Math (K-12)",
      "Physics",
      "Computer Science",
      "SAT/AP test prep",
    ],
    education: "M.S. Computer Science, Stanford University",
    categories: ["Tutoring"],
    employmentType: "part-time",
    image: "https://picsum.photos/seed/pro3/200/200",
    responseTime: "Responds within 30 minutes",
    availability: "Mon-Fri, 3pm-9pm; Sat, 10am-4pm",
    reviews: [
      {
        id: "r3a",
        author: "Michael H.",
        rating: 5,
        date: "2026-04-28",
        text: "Priya helped my son go from a C to an A in AP Calculus. She explains concepts in a way that clicks and makes him actually enjoy math now.",
      },
      {
        id: "r3b",
        author: "Linda C.",
        rating: 4,
        date: "2026-03-15",
        text: "Great tutor with a patient teaching style. My daughter's confidence in science has grown tremendously since working with Priya.",
      },
    ],
  },
  {
    id: "pro4",
    name: "Aisha Johnson",
    location: "1100 Peachtree Street NE, Atlanta, GA 30309",
    city: "Atlanta",
    experience: "6 yrs exp",
    rate: "$20-28/hr",
    rating: 4.6,
    reviewCount: 38,
    bio: "Detail-oriented housekeeper with six years of experience in residential cleaning. I use eco-friendly products and follow thorough checklists to ensure every corner is spotless. I take pride in creating clean, organized spaces that feel like home.",
    shortBio: "Professional housekeeper specializing in eco-friendly deep cleaning.",
    badges: ["Background checked", "Insured", "Bonded"],
    specialties: [
      "Deep cleaning",
      "Eco-friendly products",
      "Organization",
      "Laundry & ironing",
    ],
    education: "ISSA Residential Cleaning Technician Certification",
    categories: ["Housekeeping"],
    employmentType: "flexible",
    image: "https://picsum.photos/seed/pro4/200/200",
    responseTime: "Responds within 1 hour",
    availability: "Mon-Sat, 8am-5pm",
    reviews: [
      {
        id: "r4a",
        author: "Tanya B.",
        rating: 5,
        date: "2026-05-05",
        text: "Aisha transformed our home! She's meticulous, efficient, and always leaves everything smelling fresh. We've been using her services biweekly for a year now.",
      },
      {
        id: "r4b",
        author: "Greg N.",
        rating: 4,
        date: "2026-04-20",
        text: "Very reliable and does a thorough job every time. I appreciate that she uses green cleaning products since we have young kids at home.",
      },
      {
        id: "r4c",
        author: "Monica S.",
        rating: 5,
        date: "2026-03-08",
        text: "Aisha is a lifesaver. She organized my entire closet system in addition to the regular cleaning. Above and beyond!",
      },
    ],
  },
  {
    id: "pro5",
    name: "Tyler Brooks",
    location: "330 West 42nd Street, New York, NY 10036",
    city: "New York",
    experience: "3 yrs exp",
    rate: "$25-35/hr",
    rating: 4.5,
    reviewCount: 22,
    bio: "Certified dog trainer and pet sitter with three years of professional experience. I offer dog walking, overnight pet sitting, and basic obedience training. I treat every pet like my own and send regular photo updates to give owners peace of mind.",
    shortBio: "Certified dog trainer and pet sitter offering walks, sitting, and training.",
    badges: ["Background checked", "Pet first aid certified", "Insured"],
    specialties: [
      "Dog walking",
      "Overnight pet sitting",
      "Basic obedience training",
      "Cat care",
    ],
    education: "CPDT-KA Certified Professional Dog Trainer",
    categories: ["Pet Care"],
    employmentType: "flexible",
    image: "https://picsum.photos/seed/pro5/200/200",
    responseTime: "Responds within 45 minutes",
    availability: "7 days a week, 7am-9pm",
    reviews: [
      {
        id: "r5a",
        author: "Emily F.",
        rating: 5,
        date: "2026-04-30",
        text: "Tyler is amazing with our anxious rescue dog. He's patient, consistent, and always sends adorable photos during walks. Our dog gets so excited when he sees Tyler!",
      },
      {
        id: "r5b",
        author: "Chris D.",
        rating: 4,
        date: "2026-03-18",
        text: "Used Tyler for overnight pet sitting while we traveled. He followed all our instructions perfectly and our cat seemed very comfortable with him.",
      },
    ],
  },
  {
    id: "pro6",
    name: "Helen Park",
    location: "2200 Michigan Avenue, Chicago, IL 60616",
    city: "Chicago",
    experience: "10 yrs exp",
    rate: "$25-35/hr",
    rating: 4.9,
    reviewCount: 55,
    bio: "Experienced nanny and household manager with a decade of experience caring for families with multiple children. I handle everything from school pickups and homework help to meal planning and light housekeeping. Families tell me I bring calm and structure to busy households.",
    shortBio: "Seasoned nanny and household manager for busy families with multiple children.",
    badges: [
      "Background checked",
      "CPR certified",
      "First Aid certified",
      "Trustline registered",
    ],
    specialties: [
      "Newborn care",
      "School-age children",
      "Homework assistance",
      "Household management",
    ],
    education: "A.A. Child Development, City Colleges of Chicago",
    categories: ["Child Care", "Housekeeping"],
    employmentType: "full-time",
    image: "https://picsum.photos/seed/pro6/200/200",
    responseTime: "Responds within 1 hour",
    availability: "Mon-Fri, 7am-7pm",
    reviews: [
      {
        id: "r6a",
        author: "Amy Z.",
        rating: 5,
        date: "2026-05-10",
        text: "Helen has been with our family for three years and we can't imagine life without her. She manages three kids, meals, and homework flawlessly.",
      },
      {
        id: "r6b",
        author: "Nathan K.",
        rating: 5,
        date: "2026-04-02",
        text: "The best nanny we've ever had. Helen is proactive, organized, and our kids absolutely love her. She anticipated needs before we even mentioned them.",
      },
      {
        id: "r6c",
        author: "Rachel G.",
        rating: 5,
        date: "2026-02-28",
        text: "Helen brought so much structure to our chaotic household. She's a true professional who genuinely loves working with children.",
      },
    ],
  },
  {
    id: "pro7",
    name: "Daniel Okafor",
    location: "5500 Westheimer Road, Houston, TX 77056",
    city: "Houston",
    experience: "7 yrs exp",
    rate: "$30-42/hr",
    rating: 4.7,
    reviewCount: 41,
    bio: "Licensed vocational nurse providing in-home care for adults with disabilities and chronic conditions. I specialize in post-surgical recovery assistance, physical therapy exercises, and daily living support. My goal is to help every client maximize their independence and quality of life.",
    shortBio: "Licensed vocational nurse specializing in adult home care and recovery support.",
    badges: ["Background checked", "LVN licensed", "CPR certified", "Insured"],
    specialties: [
      "Post-surgical care",
      "Physical therapy support",
      "Chronic condition management",
      "Daily living assistance",
    ],
    education: "Licensed Vocational Nurse, Houston Community College",
    categories: ["Adult Care", "Senior Care"],
    employmentType: "full-time",
    image: "https://picsum.photos/seed/pro7/200/200",
    responseTime: "Responds within 2 hours",
    availability: "Mon-Fri, 8am-6pm; On-call weekends",
    reviews: [
      {
        id: "r7a",
        author: "Patricia V.",
        rating: 5,
        date: "2026-05-08",
        text: "Daniel helped my husband recover after hip surgery. He was knowledgeable, gentle, and always encouraging. We couldn't have managed without him.",
      },
      {
        id: "r7b",
        author: "Lawrence T.",
        rating: 5,
        date: "2026-04-14",
        text: "Professional and compassionate. Daniel understood my needs and adapted the care plan as I progressed. I felt safe and well-cared-for at all times.",
      },
      {
        id: "r7c",
        author: "Diane R.",
        rating: 4,
        date: "2026-03-01",
        text: "Daniel is punctual, thorough, and has a calming presence. He made the transition from hospital to home care seamless for our family.",
      },
    ],
  },
  {
    id: "pro8",
    name: "Samantha Reed",
    location: "900 16th Street NW, Denver, CO 80202",
    city: "Denver",
    experience: "4 yrs exp",
    rate: "$18-25/hr",
    rating: 4.4,
    reviewCount: 19,
    bio: "College graduate and animal lover offering reliable pet care services including daily walks, feeding visits, and multi-day boarding at my home. I have experience with dogs, cats, rabbits, and reptiles. Your pets will get plenty of exercise, attention, and love.",
    shortBio: "Versatile pet sitter experienced with dogs, cats, rabbits, and reptiles.",
    badges: ["Background checked", "Pet first aid certified"],
    specialties: [
      "Dog walking",
      "In-home boarding",
      "Exotic pet care",
      "Feeding visits",
    ],
    education: "B.S. Biology, Colorado State University",
    categories: ["Pet Care"],
    employmentType: "part-time",
    image: "https://picsum.photos/seed/pro8/200/200",
    responseTime: "Responds within 3 hours",
    availability: "Mon-Sun, 9am-7pm",
    reviews: [
      {
        id: "r8a",
        author: "Jason W.",
        rating: 5,
        date: "2026-04-25",
        text: "Samantha watched our two dogs and bearded dragon for a week while we were on vacation. She sent daily updates with photos and everything was perfect when we got home.",
      },
      {
        id: "r8b",
        author: "Kimberly A.",
        rating: 4,
        date: "2026-03-12",
        text: "Reliable and caring. Samantha clearly loves animals and our dog is always happy and tired after his walks with her. Great value for the price.",
      },
    ],
  },
  {
    id: "pro9",
    name: "Rebecca Liu",
    location: "1400 NW Irving Street, Portland, OR 97209",
    city: "Portland",
    experience: "9 yrs exp",
    rate: "$35-50/hr",
    rating: 4.8,
    reviewCount: 44,
    bio: "Experienced educator and private tutor specializing in language arts, ESL, and college admissions counseling. I have helped over 200 students improve their writing, reading comprehension, and test scores. I also guide families through the college application process from start to finish.",
    shortBio: "Language arts tutor and college admissions counselor with 9 years of experience.",
    badges: ["Background checked", "Degree verified", "References verified"],
    specialties: [
      "ESL instruction",
      "College essay coaching",
      "SAT/ACT reading & writing",
      "Reading comprehension",
    ],
    education: "M.A. English Literature, Reed College",
    categories: ["Tutoring"],
    employmentType: "part-time",
    image: "https://picsum.photos/seed/pro9/200/200",
    responseTime: "Responds within 1 hour",
    availability: "Mon-Thu, 4pm-9pm; Sat, 9am-3pm",
    reviews: [
      {
        id: "r9a",
        author: "Tom L.",
        rating: 5,
        date: "2026-05-12",
        text: "Rebecca coached our daughter through her college essays and she got into her top-choice school. Her feedback was detailed, encouraging, and transformative.",
      },
      {
        id: "r9b",
        author: "Yuki M.",
        rating: 5,
        date: "2026-04-08",
        text: "As an ESL learner, I was struggling with academic English. Rebecca's lessons were exactly what I needed. My writing improved dramatically in just two months.",
      },
      {
        id: "r9c",
        author: "Sandra J.",
        rating: 4,
        date: "2026-02-20",
        text: "Very knowledgeable and professional. Rebecca helped my son raise his SAT reading score by 120 points. Worth every penny.",
      },
    ],
  },
  {
    id: "pro10",
    name: "Marcus Williams",
    location: "3200 Las Vegas Blvd S, Las Vegas, NV 89109",
    city: "Las Vegas",
    experience: "15 yrs exp",
    rate: "$26-38/hr",
    rating: 4.9,
    reviewCount: 72,
    bio: "Veteran caregiver with fifteen years of experience across senior care, adult care, and housekeeping. I provide compassionate companion care, meal preparation, light housekeeping, and transportation for appointments. Families trust me because I treat their loved ones like my own.",
    shortBio: "Veteran caregiver with 15 years spanning senior care, adult care, and housekeeping.",
    badges: [
      "Background checked",
      "CPR certified",
      "First Aid certified",
      "Insured",
      "Bonded",
    ],
    specialties: [
      "Companion care",
      "Meal preparation",
      "Light housekeeping",
      "Transportation",
    ],
    education: "Home Health Aide Certification, College of Southern Nevada",
    categories: ["Senior Care", "Adult Care", "Housekeeping"],
    employmentType: "flexible",
    image: "https://picsum.photos/seed/pro10/200/200",
    responseTime: "Responds within 30 minutes",
    availability: "Mon-Sun, flexible hours",
    reviews: [
      {
        id: "r10a",
        author: "Barbara H.",
        rating: 5,
        date: "2026-05-15",
        text: "Marcus has cared for my elderly mother for over two years. He's become part of our family. His dedication, patience, and kindness are unmatched.",
      },
      {
        id: "r10b",
        author: "Steven C.",
        rating: 5,
        date: "2026-04-22",
        text: "We needed someone to help with both caregiving and light housework for my father. Marcus handles everything seamlessly and Dad genuinely enjoys his company.",
      },
      {
        id: "r10c",
        author: "Angela F.",
        rating: 5,
        date: "2026-03-30",
        text: "Marcus is the most dependable caregiver we have ever hired. He's always on time, always cheerful, and always goes the extra mile. Five stars without question.",
      },
    ],
  },
];

export function getProfessionalById(id: string): Professional | undefined {
  return professionals.find((p) => p.id === id);
}

export function getProfessionalsByCategory(category: string): Professional[] {
  return professionals.filter((p) => p.categories.includes(category));
}

export default professionals;
