import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, dir, ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    dir={dir}
    className={cn(
      "flex h-11 w-full rounded-xl border border-[#DCE6F0] bg-white px-3.5 py-2 text-sm text-[#25364A] shadow-sm outline-none transition placeholder:text-[#9AA9B8] focus:border-[#8DBDEB] focus:ring-4 focus:ring-[#EAF4FF] disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
