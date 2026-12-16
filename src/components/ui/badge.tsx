import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#EAF4FF] text-[#356A9A]",
        success: "border-transparent bg-[#E8F4EF] text-[#2F765D]",
        secondary: "border-transparent bg-[#F0F4F8] text-[#52677B]",
        outline: "border-[#DCE6F0] text-[#52677B]",
        warning: "border-transparent bg-[#FFF4DE] text-[#94631D]",
        destructive: "border-transparent bg-[#FCEAEC] text-[#A43E48]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
