import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-24 w-full rounded-xl border border-[#DCE6F0] bg-white px-3.5 py-3 text-sm text-[#25364A] shadow-sm outline-none transition placeholder:text-[#9AA9B8] focus:border-[#8DBDEB] focus:ring-4 focus:ring-[#EAF4FF] disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
