"use client";
import { track } from "@/lib/analytics";

export function TrackedLink({
  event,
  params,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: string;
  params?: Record<string, string | number | boolean>;
}) {
  return (
    <a
      {...props}
      onClick={(e) => {
        track(event, params);
        props.onClick?.(e);
      }}
    />
  );
}
