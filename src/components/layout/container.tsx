import * as React from "react";
import { cn } from "@/utils/cn";

export function Container({
  className,
  as: Element = "div",
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "main" | "section" | "article" | "header" | "footer";
}) {
  return <Element className={cn("layout-container", className)} {...props} />;
}
