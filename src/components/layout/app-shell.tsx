import * as React from "react";
import { cn } from "@/utils/cn";

type AppShellProps = React.ComponentPropsWithoutRef<"div"> & {
  header?: React.ReactNode;
  footer?: React.ReactNode;
};

export function AppShell({ className, children, header, footer, ...props }: AppShellProps) {
  return (
    <div className={cn("app-shell", className)} {...props}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="app-shell__header" aria-label="Site header">{header}</header>
      <main className="app-shell__main" id="main-content">{children}</main>
      <footer className="app-shell__footer" aria-label="Site footer">{footer}</footer>
    </div>
  );
}
