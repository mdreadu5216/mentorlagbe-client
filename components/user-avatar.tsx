"use client"

import { useState } from "react"

import { initials } from "@/lib/format"
import { cn } from "@/lib/utils"

export function UserAvatar({
  name,
  image,
  className,
  textClassName,
}: {
  name: string
  image?: string | null
  className?: string
  textClassName?: string
}) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(image) && !failed

  return (
    <span
      className={cn(
        "grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-border/70 bg-brand/15 text-xs font-semibold text-foreground",
        className
      )}
      aria-hidden="true"
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatars come from ImgBB or the local demo uploader
        <img
          src={image as string}
          alt=""
          className="size-full object-cover"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={textClassName}>{initials(name) || "?"}</span>
      )}
    </span>
  )
}
