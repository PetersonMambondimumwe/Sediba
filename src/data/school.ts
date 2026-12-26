export interface HighlightSlide {
  id: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface AcademicPhase {
  id: string;
  label: string;
  grades: string;
  headline: string;
  overview: string;
  subjects: string[];
  schoolDay: string;
  assessment: string;
  classFocus: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface CommunityPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface QuestionItem {
  id: string;
  question: string;
  answer: string;
}

export const SCHOOL_INFO = {
  name: 'Sediba Academy',
  motto: 'Fountain of Hope',
  logo: './images/sediba-logo.png',
  addressShort: 'End of Kalahari Street, Kuruman',
  addressFull: 'End of Kalahari Street, Kuruman, 8460, Northern Cape, South Africa',
  phoneDisplay: '+27 53 712 0820',
  phoneHref: 'tel:+27537120820',
  facebookUrl: 'https://www.facebook.com/sedibaacademy/',
  instagramHandle: '@sedibaacademy',
  officeHours: 'Monday to Friday, 07:30 to 15:30',
};

export const HIGHLIGHT_SLIDES: HighlightSlide[] = [
  {
    id: 'pride',
    headline: 'A shared culture of pride and discipline',
    summary:
      'From primary grades through high school, Sediba Academy learners wear their purple and grey with quiet confidence, supported by teachers who know every student by name.',
    image: './images/sediba-learners-group.jpg',
    imageAlt:
      'Sediba Academy learners in purple jerseys and tartan skirts gathered in front of the Fountain of Hope school backdrop',
    objectPosition: 'object-top',
  },
  {
    id: 'provincial',
    headline: 'Representing Kuruman at provincial level',
    summary:
      'Senior student delegates take their place beyond the classroom, attending forums such as the Northern Cape Provincial Legislature as articulate ambassadors for the school.',
    image: './images/sediba-legislature.jpg',
    imageAlt:
      'Two senior Sediba Academy learners in uniform wearing VIP badges at the Northern Cape Provincial Legislature',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'recognition',
    headline: 'Academic milestones shared with families',
    summary:
      'Annual Awards Night brings parents, guardians, and teachers together to recognise consistent effort, subject achievement, and personal growth across every grade.',
    image: './images/sediba-awards-family.jpg',
    imageAlt:
      'A Sediba Academy learner holding her 2026 Certificate of Recognition alongside proud family members at Awards Night',
    objectPosition: 'object-top',
  },
];

export const ACADEMIC_PHASES: AcademicPhase[] = [
  {
    id: 'foundation',
    label: 'Foundation',
    grades: 'Grade R to Grade 3',
    headline: 'Reading, numeracy, and daily confidence',
    overview:
      'Young learners build steady habits in phonics, home language fluency, mental arithmetic, and guided movement in calm, attentive classrooms.',
    subjects: [
      'English Home Language',
      'First Additional Language',
      'Foundational Mathematics',
      'Life Skills and Sport',
    ],
    schoolDay: '07:45 to 13:15',
    assessment: 'Continuous classroom observation and termly progress reports',
    classFocus: 'Phonics fluency, number sense, and social readiness',
    image: './images/sediba-awards-foundation.jpg',
    imageAlt: 'A young Sediba Academy Foundation Phase learner smiling with her educator and 2026 Award Ceremony certificate',
    objectPosition: 'object-top',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    grades: 'Grade 4 to Grade 6',
    headline: 'Independent study habits take shape',
    overview:
      'Learners transition to subject-focused teaching across Natural Sciences, Social Sciences, and structured writing with regular feedback for families.',
    subjects: [
      'English and Additional Languages',
      'Mathematics',
      'Natural Sciences and Technology',
      'Social Sciences and Life Skills',
    ],
    schoolDay: '07:45 to 14:00',
    assessment: 'Termly formal tasks and moderated mid-year and year-end papers',
    classFocus: 'Structured comprehension, scientific inquiry, and problem solving',
    image: './images/sediba-awards-academic.jpg',
    imageAlt: 'A Sediba Academy Intermediate Phase learner holding her Certificate of Academic Excellence alongside her teacher',
    objectPosition: 'object-top',
  },
  {
    id: 'senior',
    label: 'Senior',
    grades: 'Grade 7 to Grade 9',
    headline: 'Broad foundations before subject selection',
    overview:
      'Senior Phase deepens analytical work across nine learning areas and prepares learners for the General Education Certificate (GEC) benchmark.',
    subjects: [
      'Mathematics and Natural Sciences',
      'Economic and Management Sciences',
      'Technology and Creative Arts',
      'Languages and Social Sciences',
    ],
    schoolDay: '07:45 to 14:30',
    assessment: 'General Education Certificate (GEC) evaluations and guided FET subject choice',
    classFocus: 'Abstract reasoning, exam technique, and leadership readiness',
    image: './images/sediba-awards-grade8.jpg',
    imageAlt: 'A Grade 8 Sediba Academy learner in grey blazer and purple vest receiving her 2026 Awards Night certificate',
    objectPosition: 'object-top',
  },
  {
    id: 'fet',
    label: 'FET Matric',
    grades: 'Grade 10 to Grade 12',
    headline: 'Focused preparation for Grade 12',
    overview:
      'Senior candidates follow an Umalusi-moderated National Senior Certificate programme with structured revision blocks, leadership roles, and tertiary guidance.',
    subjects: [
      'Mathematics or Mathematical Literacy',
      'Physical Sciences and Life Sciences',
      'Accounting and Business Studies',
      'English Home Language and Additional Language',
    ],
    schoolDay: '07:45 to 15:00 (with afternoon study)',
    assessment: 'Umalusi-moderated National Senior Certificate (NSC)',
    classFocus: 'Bachelor-pass readiness, exam discipline, and civic leadership',
    image: './images/sediba-legislature.jpg',
    imageAlt: 'Senior Sediba Academy student delegates representing the school at the Northern Cape Provincial Legislature',
    objectPosition: 'object-[50%_15%]',
  },
];

export const COMMUNITY_PHOTOS: CommunityPhoto[] = [
  {
    id: 'families-staff',
    title: 'Built with Kuruman families',
    caption: 'Parents, learners, and school staff celebrating community appreciation in front of the Sediba house crests.',
    image: './images/sediba-community-group.jpg',
    imageAlt: 'Sediba Academy staff, parents, and a young learner smiling together with appreciation gift hampers in front of the school crest wall',
    objectPosition: 'object-top',
  },
  {
    id: 'appreciation',
    title: 'Educators who stay connected',
    caption: 'Close partnerships between teachers and families keep communication open throughout every school term.',
    image: './images/sediba-community-staff.jpg',
    imageAlt: 'Two Sediba Academy community members smiling together with a gift basket in front of the school house emblems',
    objectPosition: 'object-top',
  },
];

export const FAQ_ITEMS: QuestionItem[] = [
  {
    id: 'admissions',
    question: 'How do I apply for 2027',
    answer:
      'Start by calling the administration office on +27 53 712 0820 or visiting the campus at the end of Kalahari Street in Kuruman. The office will confirm space in your child’s grade, arrange a campus visit, and provide the current application pack.',
  },
  {
    id: 'curriculum',
    question: 'Which curriculum is taught',
    answer:
      'Sediba Academy is a registered independent school in the Northern Cape. Learners write South African national assessments, including General Education Certificate (GEC) evaluations in the senior phase and Umalusi-moderated National Senior Certificate examinations in Grade 12.',
  },
  {
    id: 'fees',
    question: 'How do I get fee details',
    answer:
      'Annual tuition schedules vary by phase and are issued directly by the school’s finance office. Contact +27 53 712 0820 during office hours (Monday to Friday, 07:30 to 15:30) or submit an enquiry below to receive the latest schedule.',
  },
  {
    id: 'campus-visits',
    question: 'Can families visit the campus',
    answer:
      'Yes. Prospective parents and learners are welcome to book a weekday morning visit on Kalahari Street to meet phase staff, experience the school atmosphere, and ask questions in person.',
  },
];
