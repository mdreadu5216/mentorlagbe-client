import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Stars({
  rating,
  className,
  starClassName,
}: {
  rating: number
  className?: string
  starClassName?: string
}) {
  return (
    <span
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className={cn("flex items-center gap-0.5", className)}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <StarIcon
          key={index}
          aria-hidden="true"
          className={cn(
            "size-4",
            index < Math.round(rating)
              ? "fill-current text-brand"
              : "text-muted-foreground/30",
            starClassName
          )}
        />
      ))}
    </span>
  )
}

export { Stars }
