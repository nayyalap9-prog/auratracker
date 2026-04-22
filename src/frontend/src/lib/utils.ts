import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a bigint amount (stored as cents/smallest unit) to a currency string.
 * e.g. 229500n → "$2,295.00"
 */
export function formatCurrency(amount: bigint | number): string {
  const cents = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

/**
 * Format a bigint nanosecond timestamp (from IC) to a readable date string.
 * e.g. 1698364800000000000n → "Oct 26, 2023"
 */
export function formatDate(timestamp: bigint | number): string {
  const ms =
    typeof timestamp === "bigint" ? Number(timestamp / 1_000_000n) : timestamp;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(ms));
}

/**
 * Format timestamp to short date like "26/5/23"
 */
export function formatShortDate(timestamp: bigint | number): string {
  const ms =
    typeof timestamp === "bigint" ? Number(timestamp / 1_000_000n) : timestamp;
  const d = new Date(ms);
  return `${d.getDate()}/${d.getMonth() + 1}/${String(d.getFullYear()).slice(-2)}`;
}

/**
 * Convert a JS Date to an IC nanosecond timestamp (bigint).
 */
export function dateToTimestamp(date: Date): bigint {
  return BigInt(date.getTime()) * 1_000_000n;
}

/**
 * Convert an IC nanosecond timestamp to JS Date.
 */
export function timestampToDate(ts: bigint): Date {
  return new Date(Number(ts / 1_000_000n));
}

/**
 * Get current month/year as [bigint, bigint]
 */
export function currentMonthYear(): [bigint, bigint] {
  const now = new Date();
  return [BigInt(now.getMonth() + 1), BigInt(now.getFullYear())];
}
