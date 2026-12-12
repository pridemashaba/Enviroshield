"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type SeparatorProps = React.HTMLAttributes<HTMLHRElement>

const Separator = React.forwardRef<HTMLHRElement, SeparatorProps>(
  ({ className, ...props }, ref) => (
    <hr
      ref={ref}
      className={cn(
        "relative my-1 flex h-[1px] w-full shrink-0 cursor-default rounded-full bg-slate-200 border-none",
        className,
      )}
      {...props}
    />
  ),
)
Separator.displayName = "Separator"

export { Separator }
