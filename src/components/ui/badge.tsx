import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-lime/20 text-lime-800 dark:text-lime border border-lime/40",
        orange: "bg-orange/15 text-orange-700 dark:text-orange border border-orange/35",
        cyan: "bg-cyan/15 text-cyan-800 dark:text-cyan border border-cyan/35",
        secondary: "bg-muted text-muted-foreground border border-border",
        success: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
        danger: "bg-red-500/15 text-red-700 dark:text-red-400 border border-red-500/30",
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
