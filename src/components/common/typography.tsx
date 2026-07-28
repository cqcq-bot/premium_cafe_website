import * as React from "react";
import { cn } from "@/utils/cn";

export function Eyebrow({ className, ...props }: React.ComponentPropsWithoutRef<"p">) {
  return <p className={cn("type-eyebrow", className)} {...props} />;
}
export function Heading({ className, ...props }: React.ComponentPropsWithoutRef<"h2">) {
  return <h2 className={cn("type-heading", className)} {...props} />;
}
export function Body({ className, ...props }: React.ComponentPropsWithoutRef<"p">) {
  return <p className={cn("type-body", className)} {...props} />;
}
export function Caption({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return <span className={cn("type-caption", className)} {...props} />;
}
