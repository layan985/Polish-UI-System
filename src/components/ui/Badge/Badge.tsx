"use client";

import React from "react";
import { cn } from "@/src/lib/utils/cn";
import styles from "./Badge.module.css";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "success" | "warning" | "danger" | "info";
  children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "neutral", children, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(styles.badge, styles[`variant-${variant}`], className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

