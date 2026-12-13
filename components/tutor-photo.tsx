import Image from "next/image"

import type { Tutor } from "@/lib/tutors"
import { cn } from "@/lib/utils"

/**
 * Shared tutor portrait renderer. Every tutor has a real, licensed portrait in
 * /public/tutors, cropped to a portrait ratio. We always use `object-cover`
 * with a face-friendly focal point so the same asset works for the tall hero
 * card, the 5:4 tutor cards and the small circular avatars.
 */
function TutorPhoto({
  tutor,
  sizes,
  preload,
  decorative,
  className,
}: {
  tutor: Tutor
  sizes: string
  preload?: boolean
  decorative?: boolean
  className?: string
}) {
  return (
    <Image
      src={tutor.photo}
      alt={decorative ? "" : `Portrait of ${tutor.name}`}
      fill
      sizes={sizes}
      preload={preload}
      className={cn("object-cover object-[50%_22%]", className)}
    />
  )
}

export { TutorPhoto }
