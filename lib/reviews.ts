export type Review = {
  id: string
  name: string
  initials: string
  subject: string
  subjectSlug: string
  rating: number
  date: string
  title: string
  quote: string
  verified: boolean
}

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Nadia Hasan",
    initials: "NH",
    subject: "Mathematics",
    subjectSlug: "mathematics",
    rating: 5,
    date: "Nov 2026",
    title: "Went from a C to an A in one term",
    quote:
      "Ayesha broke down calculus in a way my school never could. Weekly homework, clear notes, and she always checked whether I actually understood before moving on.",
    verified: true,
  },
  {
    id: "r2",
    name: "Tom Becker",
    initials: "TB",
    subject: "IELTS",
    subjectSlug: "ielts",
    rating: 5,
    date: "Nov 2026",
    title: "Band 7.5 after 6 weeks",
    quote:
      "Daniel's feedback on my writing task 2 was brutally honest and exactly what I needed. Mock tests every weekend made the real exam feel easy.",
    verified: true,
  },
  {
    id: "r3",
    name: "Camila Duarte",
    initials: "CD",
    subject: "Spanish",
    subjectSlug: "spanish",
    rating: 5,
    date: "Oct 2026",
    title: "Finally speaking without freezing",
    quote:
      "Sofia is so patient. We only speak Spanish in lessons and she gently corrects me as we go. My confidence in meetings at work has completely changed.",
    verified: true,
  },
  {
    id: "r4",
    name: "Ahmed Karim",
    initials: "AK",
    subject: "Programming",
    subjectSlug: "programming",
    rating: 5,
    date: "Oct 2026",
    title: "Built my first real app",
    quote:
      "Marcus doesn't just give answers — he makes you reason through the problem. In three months I went from tutorials to shipping a full-stack project.",
    verified: true,
  },
  {
    id: "r5",
    name: "Leila Morgan",
    initials: "LM",
    subject: "Biology",
    subjectSlug: "biology",
    rating: 4,
    date: "Sep 2026",
    title: "Great GCSE results",
    quote:
      "Priya made genetics and ecology click for my daughter. Occasionally the online whiteboard lagged, but the teaching itself was excellent.",
    verified: true,
  },
  {
    id: "r6",
    name: "Ethan Park",
    initials: "EP",
    subject: "SAT",
    subjectSlug: "sat",
    rating: 5,
    date: "Sep 2026",
    title: "1520 — 180 points up",
    quote:
      "James focuses on the exact question types I kept missing instead of endless general practice. The score report reviews after each test were gold.",
    verified: true,
  },
  {
    id: "r7",
    name: "Grace Okafor",
    initials: "GO",
    subject: "English",
    subjectSlug: "english",
    rating: 5,
    date: "Aug 2026",
    title: "Essays actually make sense now",
    quote:
      "Emily taught me a structure I could reuse for any essay. She left thoughtful comments on every draft, and my last paper got the highest mark in my class.",
    verified: true,
  },
  {
    id: "r8",
    name: "Jonas Weber",
    initials: "JW",
    subject: "Guitar",
    subjectSlug: "guitar",
    rating: 5,
    date: "Aug 2026",
    title: "Playing songs in the first month",
    quote:
      "Kenji got me playing real songs in week three. He sends short practice videos after each lesson so I never forget what to work on.",
    verified: true,
  },
  {
    id: "r9",
    name: "Mei Tan",
    initials: "MT",
    subject: "Drawing",
    subjectSlug: "drawing",
    rating: 4,
    date: "Jul 2026",
    title: "Patient with a total beginner",
    quote:
      "I had never drawn seriously before. Amara started with simple shapes and shading, and now I keep a proper sketchbook. Wish lessons were a bit longer.",
    verified: true,
  },
  {
    id: "r10",
    name: "Oliver Smith",
    initials: "OS",
    subject: "Chemistry",
    subjectSlug: "chemistry",
    rating: 5,
    date: "Jul 2026",
    title: "Organic chemistry demystified",
    quote:
      "Priya draws out mechanisms step by step and waits until you can explain it back. My university retake felt completely different this time.",
    verified: true,
  },
  {
    id: "r11",
    name: "Farhan Chowdhury",
    initials: "FC",
    subject: "Physics",
    subjectSlug: "physics",
    rating: 3,
    date: "Jun 2026",
    title: "Good teaching, scheduling was tricky",
    quote:
      "The lessons themselves were clear and well prepared, but rescheduling across time zones took a few tries. Once we fixed a weekly slot it worked fine.",
    verified: true,
  },
]
