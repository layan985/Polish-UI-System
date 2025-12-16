"use client";

import React from "react";
import { cn } from "@/src/lib/utils/cn";
import styles from "./Skeleton.module.css";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  rounded?: boolean;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, rounded = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          styles.skeleton,
          rounded ? styles.rounded : "",
          className
        )}
        {...props}
      />
    );
  }
);

Skeleton.displayName = "Skeleton";

