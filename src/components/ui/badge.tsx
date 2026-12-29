import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-lime/15 text-lime border border-lime/30",
        orange: "bg-orange/15 text-orange border border-orange/30",
        cyan: "bg-cyan/15 text-cyan border border-cyan/30",
        secondary: "bg-muted text-muted-foreground border border-border",
        success: "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30",
        danger: "bg-red-500/15 text-red-500 border border-red-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
