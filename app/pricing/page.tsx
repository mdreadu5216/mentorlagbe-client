import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PlanGrid } from "@/components/pricing/plan-grid"
import { SectionHeading } from "@/components/section-heading"

export const metadata = {
  title: "Pricing and Pro plans",
  description:
    "Compare the free and Pro plans for MentorLagbe students and tutors. Upgrade with Stripe Checkout for unlimited posts and priority applications.",
}

const faqs = [
  {
    question: "Is the free plan really free?",
    answer:
      "Yes. Creating an account, browsing approved batches and applying to tuitions costs nothing. The free plan only limits how many tuitions a tutor can post (two) and how many a student can save (five).",
  },
  {
    question: "What does Pro unlock for tutors?",
    answer:
      "Pro tutors can post unlimited tuition batches, receive a verified Pro badge on their listings and appear earlier in search results.",
  },
  {
    question: "What does Pro unlock for students?",
    answer:
      "Pro students can save unlimited tuitions, get priority review on applications and show a Pro badge on their profile.",
  },
  {
    question: "How does the payment work?",
    answer:
      "Subscriptions run through Stripe Checkout. After a successful payment the transaction is stored in the payments collection and your account is upgraded to Pro immediately.",
  },
  {
    question: "Can I cancel later?",
    answer:
      "Yes. Pro is a monthly subscription, so you can stop it whenever you like from the Stripe customer portal. Your existing posts and applications stay intact.",
  },
]

export default function PricingPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Pricing"
        title={
          <>
            Free to start.{" "}
            <span className="italic text-brand">Pro when you are ready.</span>
          </>
        }
        description="One simple upgrade path for tutors filling batches and students applying seriously. Everything else stays free forever."
        align="center"
      />

      <PlanGrid />

      <section className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-display text-3xl tracking-tight">Questions, answered</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Still unsure which plan fits? Start free — you can upgrade the moment a batch fills up
            or your application list grows.
          </p>
        </div>

        <Accordion className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger className="text-left text-sm font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  )
}
