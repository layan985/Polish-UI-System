/**
 * Accessibility utilities
 */

export function generateId(prefix: string = "polish"): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
}

export function getAriaDescribedBy(
  hintId?: string,
  errorId?: string
): string | undefined {
  const ids = [hintId, errorId].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

