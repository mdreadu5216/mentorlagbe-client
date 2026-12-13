import { getSubjectBySlug } from "@/lib/subjects"
import {
  tutors,
  type Tutor,
  type TutorLevel,
  type TutorSlot,
  type TutorStyle,
} from "@/lib/tutors"

export type FitAnswers = {
  subject: string
  level: TutorLevel
  slot: TutorSlot
  style: TutorStyle
}

export type FitMatch = {
  tutor: Tutor
  score: number
  reasons: string[]
}

export const levelLabels: Record<TutorLevel, string> = {
  starter: "Just starting out",
  foundation: "Building the basics",
  exam: "Preparing for an exam",
  advanced: "Pushing into advanced work",
}

export const slotLabels: Record<TutorSlot, string> = {
  "weekday-evening": "Weekday evenings",
  "weekend-morning": "Weekend mornings",
  lunchtime: "Lunch breaks",
  flexible: "It changes week to week",
}

export const styleLabels: Record<TutorStyle, string> = {
  structured: "Step-by-step and structured",
  challenge: "Fast, challenging and direct",
  conversation: "Conversation-first",
  project: "Learning by building",
}

const levelReasons: Record<TutorLevel, string> = {
  starter: "Great at building confidence from zero",
  foundation: "Strong at filling gaps in the basics",
  exam: "Proven exam-prep track record",
  advanced: "Comfortable with advanced material",
}

const slotPhrases: Record<TutorSlot, string> = {
  "weekday-evening": "on weekday evenings",
  "weekend-morning": "on weekend mornings",
  lunchtime: "over lunch breaks",
  flexible: "across the week",
}

const styleReasons: Record<TutorStyle, string> = {
  structured: "Teaches in clear, structured steps",
  challenge: "Pushes you with harder problems",
  conversation: "Keeps lessons conversational",
  project: "Teaches through real projects",
}

export function scoreTutors(answers: FitAnswers): FitMatch[] {
  const subject = getSubjectBySlug(answers.subject)

  return tutors
    .map((tutor) => {
      const teachesSubject = tutor.subjects.includes(answers.subject)
      const reasons: string[] = []

      let score = teachesSubject ? 55 : 18

      if (teachesSubject && subject) {
        reasons.push(`${subject.name} specialist`)
      }

      if (tutor.levels.includes(answers.level)) {
        score += 20
        reasons.push(levelReasons[answers.level])
      } else if (tutor.levels.includes("foundation")) {
        score += 9
      }

      if (tutor.slots.includes(answers.slot)) {
        score += 18
        reasons.push(`Usually free ${slotPhrases[answers.slot]}`)
      } else if (tutor.slots.includes("flexible")) {
        score += 12
        reasons.push("Works around shifting schedules")
      } else {
        score += 4
      }

      if (tutor.styles.includes(answers.style)) {
        score += 14
        reasons.push(styleReasons[answers.style])
      } else {
        score += 3
      }

      score += Math.round((tutor.rating - 4.7) * 10)
      score += Math.min(6, Math.round(tutor.lessons / 400))
      score += Math.min(3, Math.round(tutor.reviewCount / 100))

      if (!teachesSubject) {
        score = Math.min(score, 68)
      }

      return {
        tutor,
        score: Math.min(99, Math.round(score * 0.85)),
        reasons: reasons.length > 0 ? reasons.slice(0, 3) : ["Top rated on Tutor Point"],
      }
    })
    .sort(
      (a, b) => b.score - a.score || b.tutor.rating - a.tutor.rating
    )
}

export function getFitVerdict(score: number) {
  if (score >= 92) return "Exceptional fit"
  if (score >= 82) return "Strong fit"
  if (score >= 72) return "Good fit"
  return "Worth exploring"
}
