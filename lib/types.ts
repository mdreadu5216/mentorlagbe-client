export type Role = "student" | "tutor" | "admin"
export type Plan = "free" | "pro"
export type ApprovalStatus = "pending" | "approved" | "rejected"
export type ApplicationStatus = "pending" | "accepted" | "rejected"
export type TuitionMode = "Online" | "Offline"

export type SessionUser = {
  id: string
  name: string
  email: string
  image: string | null
  role: Role
  plan: Plan
  phone: string
  bio: string
}

export type Tuition = {
  id: string
  tutorId: string
  title: string
  subject: string
  classLevel: string
  mode: TuitionMode
  location: string
  monthlyFee: number
  daysPerWeek: number
  bannerImage: string
  description: string
  tutorName: string
  tutorEmail: string
  approvalStatus: ApprovalStatus
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type TuitionDetail = Tuition & {
  alreadyApplied: boolean
  isSaved: boolean
  rating: { average: number; count: number }
  reviews: Array<Review & { id: string; studentName: string }>
  tutor: {
    name: string
    image: string | null
    bio: string
    isPro: boolean
  }
}

export type Review = {
  rating: number
  feedback: string
  createdAt: string
}

export type Application = {
  id: string
  tuitionId: string
  tuitionTitle: string
  subject: string
  monthlyFee: number
  tutorId: string
  tutorName: string
  tutorEmail: string
  studentId: string
  studentName: string
  studentEmail: string
  studentPhone: string
  preferredSchedule: string
  studentNote: string
  status: ApplicationStatus
  review: Review | null
  appliedAt: string
}

export type Pagination = {
  page: number
  limit: number
  total: number
  pages: number
}

export type TuitionListResponse = {
  items: Tuition[]
  pagination: Pagination
}

export type PaymentRow = {
  id: string
  userEmail: string
  userName: string
  userRole: Role
  planName: string
  amount: number
  currency: string
  transactionId: string
  paymentStatus: "paid"
  paidAt: string
}

export type AdminUser = {
  id: string
  name: string
  email: string
  image: string | null
  role: Role
  plan: Plan
  phone: string
  createdAt: string
}

export type StudentStats = {
  totalApplied: number
  accepted: number
  pending: number
  saved: number
  plan: Plan
}

export type TutorStats = {
  totalTuitions: number
  approved: number
  pendingTuitions: number
  totalApplicants: number
  newApplicants: number
  plan: Plan
}

export type AdminStats = {
  totalUsers: number
  totalTutors: number
  totalStudents: number
  totalAdmins: number
  totalTuitions: number
  pendingTuitions: number
  approvedTuitions: number
  rejectedTuitions: number
  totalPayments: number
  totalRevenue: number
}

export type ProPlan = {
  id: "pro-tutor" | "pro-student"
  name: string
  amount: number
  currency: string
  audience: Role
  blurb: string
}
