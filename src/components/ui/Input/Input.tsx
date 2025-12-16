"use client";

import React from "react";
import { cn } from "@/src/lib/utils/cn";
import { generateId, getAriaDescribedBy } from "@/src/lib/utils/a11y";
import styles from "./Input.module.css";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  hint?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { label, hint, error, prefix, suffix, className, id, ...props },
    ref
  ) => {
    const inputId = id || generateId("input");
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;

    return (
      <div className={styles.wrapper}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}
        <div className={styles.inputWrapper}>
          {prefix && <span className={styles.prefix}>{prefix}</span>}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              styles.input,
              prefix ? styles.hasPrefix : "",
              suffix ? styles.hasSuffix : "",
              error ? styles.error : "",
              className
            )}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={getAriaDescribedBy(hintId, errorId)}
            {...props}
          />
          {suffix && <span className={styles.suffix}>{suffix}</span>}
        </div>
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

Input.displayName = "Input";

