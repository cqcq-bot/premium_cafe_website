import * as React from "react";
import { cn } from "@/utils/cn";

type StackProps = React.ComponentPropsWithoutRef<"div"> & {
  gap?: "none" | "xs" | "sm" | "md" | "lg" | "xl";
  align?: "start" | "center" | "end" | "stretch";
};

export function Stack({ className, gap = "md", align = "stretch", ...props }: StackProps) {
  return <div className={cn("layout-stack", `layout-stack--gap-${gap}`, `layout-stack--align-${align}`, className)} {...props} />;
}
