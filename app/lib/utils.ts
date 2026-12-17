/**
 * Pure, dependency-free helpers shared across server actions and components.
 *
 * Extracted so they can be unit-tested without booting Clerk/Drizzle, and
 * centralised to avoid duplicated logic in the admin/staff/dashboard modules.
 */

export interface ClerkUserLike {
  privateMetadata?: unknown
}

/**
 * A "member" is any Clerk user whose private metadata does not flag them as
 * an admin or staff account (users without a `user` type are members too).
 */
export function isMemberUser(user: ClerkUserLike): boolean {
  const metadata = user.privateMetadata as { user?: string } | null | undefined
  const userType = metadata?.user
  return !userType || (userType !== "admin" && userType !== "staff")
}

const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const

const pad2 = (n: number): string => String(n).padStart(2, "0")

/** Stable "Mon YY" label (e.g. "Mar 25") — locale-independent replacement for `toLocaleDateString`. */
export function monthKey(date: Date): string {
  return `${MONTH_LABELS[date.getMonth()]} ${pad2(date.getFullYear() % 100)}`
}

/** Stable "Mon DD" label (e.g. "Mar 05") — locale-independent replacement for `toLocaleDateString`. */
export function dayLabel(date: Date): string {
  return `${MONTH_LABELS[date.getMonth()]} ${pad2(date.getDate())}`
}

/** Returns the last `count` months (oldest → newest) as { key, label } pairs ending with the month containing `now`. */
export function recentMonthKeys(count: number, now: Date = new Date()): Array<{ key: string; label: string }> {
  const out: Array<{ key: string; label: string }> = []
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    out.push({ key: `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`, label: monthKey(d) })
  }
  return out
}

/** Returns the last `count` days (oldest → newest) as { key, label } pairs ending with `now`'s calendar day. */
export function recentDayKeys(count: number, now: Date = new Date()): Array<{ key: string; label: string }> {
  const out: Array<{ key: string; label: string }> = []
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)
    out.push({ key: `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`, label: dayLabel(d) })
  }
  return out
}

/** Start-of-day timestamp for the given date. */
export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** First instant of the current month. */
export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

/**
 * De-duplicates a list while preserving first-seen order. Faster and clearer
 * than `[...new Set(...)]` when a key function is needed.
 */
export function uniqueBy<T>(items: readonly T[], keyOf: (item: T) => string): T[] {
  const seen = new Set<string>()
  const out: T[] = []
  for (const item of items) {
    const key = keyOf(item)
    if (!seen.has(key)) {
      seen.add(key)
      out.push(item)
    }
  }
  return out
}

/**
 * Groups rows by a key and returns a Map — used instead of repeatedly calling
 * `getUserList` per row (N+1 avoidance) when building lookup tables.
 */
export function groupByKey<T>(items: readonly T[], keyOf: (item: T) => string): Map<string, T[]> {
  const map = new Map<string, T[]>()
  for (const item of items) {
    const key = keyOf(item)
    const bucket = map.get(key)
    if (bucket) {
      bucket.push(item)
    } else {
      map.set(key, [item])
    }
  }
  return map
}
