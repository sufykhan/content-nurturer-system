
import * as React from "react"
import { cn } from "@/lib/utils"

interface DiagonalSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "left-to-right" | "right-to-left"
  color?: string
}

const DiagonalSeparator = React.forwardRef<
  HTMLDivElement,
  DiagonalSeparatorProps
>(
  (
    { className, direction = "left-to-right", color = "bg-black", ...props },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "relative h-16 w-full overflow-hidden",
        className
      )}
      {...props}
    >
      <div 
        className={cn(
          "absolute inset-0 h-32 w-full transform",
          direction === "left-to-right" ? "rotate-2 -translate-y-16" : "-rotate-2 -translate-y-16",
          color
        )}
      ></div>
    </div>
  )
)
DiagonalSeparator.displayName = "DiagonalSeparator"

export { DiagonalSeparator }
