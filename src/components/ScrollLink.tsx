"use client";

import type { MouseEvent, ReactNode } from "react";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type ScrollLinkProps = {
  to: string;
  className?: string;
  children: ReactNode;
};

export function ScrollLink({ to, className, children }: ScrollLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToId(to);
    window.history.replaceState(null, "", `#${to}`);
  };

  return (
    <a href={`#${to}`} onClick={onClick} className={cn(className)}>
      {children}
    </a>
  );
}
