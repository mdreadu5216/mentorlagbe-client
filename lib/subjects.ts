import {
  AtomIcon,
  CalculatorIcon,
  ClipboardCheckIcon,
  Code2Icon,
  DnaIcon,
  FlaskConicalIcon,
  Globe2Icon,
  GuitarIcon,
  LanguagesIcon,
  MonitorSmartphoneIcon,
  PaletteIcon,
  TargetIcon,
  type LucideIcon,
} from "lucide-react"

export type SubjectCategory =
  "Academic" | "Languages" | "Test Prep" | "Tech" | "Music & Arts"

export type Subject = {
  slug: string
  name: string
  category: SubjectCategory
  icon: LucideIcon
  blurb: string
  topics: string[]
  tutors: number
  rating: number
  price: number
}

export const subjectCategories: Array<SubjectCategory | "All"> = [
  "All",
  "Academic",
  "Languages",
  "Test Prep",
  "Tech",
  "Music & Arts",
]

export const subjects: Subject[] = [
  {
    slug: "mathematics",
    name: "Mathematics",
    category: "Academic",
    icon: CalculatorIcon,
    blurb: "Algebra, calculus, geometry & more",
    topics: ["Algebra", "Calculus", "Geometry", "Statistics"],
    tutors: 1240,
    rating: 4.9,
    price: 20,
  },
  {
    slug: "physics",
    name: "Physics",
    category: "Academic",
    icon: AtomIcon,
    blurb: "Mechanics, waves & modern physics",
    topics: [
      "Mechanics",
      "Electricity & magnetism",
      "Waves & optics",
      "Thermodynamics",
    ],
    tutors: 480,
    rating: 4.8,
    price: 24,
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    category: "Academic",
    icon: FlaskConicalIcon,
    blurb: "Organic, inorganic & physical chemistry",
    topics: [
      "Organic chemistry",
      "Acids & bases",
      "Stoichiometry",
      "Lab techniques",
    ],
    tutors: 365,
    rating: 4.8,
    price: 22,
  },
  {
    slug: "biology",
    name: "Biology",
    category: "Academic",
    icon: DnaIcon,
    blurb: "Cells, genetics & human anatomy",
    topics: ["Cell biology", "Genetics", "Human anatomy", "Ecology"],
    tutors: 412,
    rating: 4.7,
    price: 21,
  },
  {
    slug: "english",
    name: "English",
    category: "Languages",
    icon: LanguagesIcon,
    blurb: "Grammar, writing & conversation",
    topics: [
      "Grammar & writing",
      "Reading comprehension",
      "Conversation",
      "Essay skills",
    ],
    tutors: 980,
    rating: 4.9,
    price: 16,
  },
  {
    slug: "spanish",
    name: "Spanish",
    category: "Languages",
    icon: Globe2Icon,
    blurb: "Beginner to fluent, exam-ready",
    topics: [
      "Conversation practice",
      "Grammar",
      "Vocabulary",
      "DELE exam prep",
    ],
    tutors: 640,
    rating: 4.8,
    price: 18,
  },
  {
    slug: "ielts",
    name: "IELTS",
    category: "Test Prep",
    icon: ClipboardCheckIcon,
    blurb: "Band 7+ strategy & mock tests",
    topics: ["Listening", "Reading", "Writing task 2", "Speaking"],
    tutors: 290,
    rating: 4.9,
    price: 25,
  },
  {
    slug: "sat",
    name: "SAT",
    category: "Test Prep",
    icon: TargetIcon,
    blurb: "Math & reading score improvement",
    topics: [
      "SAT math",
      "Reading & writing",
      "Practice tests",
      "Score strategy",
    ],
    tutors: 330,
    rating: 4.8,
    price: 28,
  },
  {
    slug: "programming",
    name: "Programming",
    category: "Tech",
    icon: Code2Icon,
    blurb: "Python, JavaScript & algorithms",
    topics: ["Python", "JavaScript", "Data structures", "Algorithms"],
    tutors: 520,
    rating: 4.9,
    price: 30,
  },
  {
    slug: "web-development",
    name: "Web Development",
    category: "Tech",
    icon: MonitorSmartphoneIcon,
    blurb: "React, Next.js & full-stack basics",
    topics: ["React", "Next.js", "CSS & layout", "REST APIs"],
    tutors: 275,
    rating: 4.8,
    price: 32,
  },
  {
    slug: "guitar",
    name: "Guitar",
    category: "Music & Arts",
    icon: GuitarIcon,
    blurb: "Chords, theory & your first song",
    topics: [
      "Chords & strumming",
      "Music theory",
      "Fingerstyle",
      "Song practice",
    ],
    tutors: 190,
    rating: 4.9,
    price: 22,
  },
  {
    slug: "drawing",
    name: "Drawing",
    category: "Music & Arts",
    icon: PaletteIcon,
    blurb: "Sketching, shading & illustration",
    topics: ["Sketching", "Shading & light", "Perspective", "Illustration"],
    tutors: 155,
    rating: 4.7,
    price: 19,
  },
]

export function getSubjectBySlug(slug: string) {
  return subjects.find((subject) => subject.slug === slug)
}

export function getRelatedSubjects(subject: Subject, limit = 4) {
  const sameCategory = subjects.filter(
    (candidate) =>
      candidate.category === subject.category && candidate.slug !== subject.slug
  )
  const others = subjects.filter(
    (candidate) =>
      candidate.category !== subject.category && candidate.slug !== subject.slug
  )

  return [...sameCategory, ...others].slice(0, limit)
}
