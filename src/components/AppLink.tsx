import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/**
 * Internal link wrapper. Paths come from the form catalog as plain strings,
 * so we relax the router's literal-union typing in one place instead of
 * scattering casts (or absolute URLs) through the pages.
 */
export function AppLink({
  to,
  className,
  children,
  ...rest
}: {
  to: string;
  className?: string;
  children: ReactNode;
} & Record<string, unknown>) {
  return (
    <Link to={to as never} className={className} {...rest}>
      {children}
    </Link>
  );
}
