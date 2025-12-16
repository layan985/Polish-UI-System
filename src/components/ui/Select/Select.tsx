"use client";

import React from "react";
import { cn } from "@/src/lib/utils/cn";
import { generateId, getAriaDescribedBy } from "@/src/lib/utils/a11y";
import styles from "./Select.module.css";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, className, id, children, ...props }, ref) => {
    const selectId = id || generateId("select");
    const hintId = hint ? `${selectId}-hint` : undefined;
    const errorId = error ? `${selectId}-error` : undefined;

    return (
      <div className={styles.wrapper}>
        {label && (
          <label htmlFor={selectId} className={styles.label}>
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(styles.select, error ? styles.error : "", className)}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={getAriaDescribedBy(hintId, errorId)}
          {...props}
        >
          {children}
        </select>
        {hint && !error && (
          <p id={hintId} className={styles.hint}>
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className={styles.errorMessage} role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

