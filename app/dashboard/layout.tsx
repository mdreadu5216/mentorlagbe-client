import { DashboardShell } from "@/components/dashboard/shell"

export const metadata = {
  title: {
    default: "Dashboard",
    template: "%s · Dashboard · MentorLagbe",
  },
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>
}
