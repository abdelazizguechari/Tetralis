import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

/** Format a number as DZD currency */
export function formatDZD(amount: number | string): string {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    return new Intl.NumberFormat('fr-DZ', {
        style: 'currency',
        currency: 'DZD',
        maximumFractionDigits: 0,
    }).format(num);
}

/** Format a number as EUR currency */
export function formatEUR(amount: number | string): string {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
    }).format(num);
}

/** Format a date string with locale awareness */
export function formatDate(date: string, locale = 'fr-DZ', opts?: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat(locale, opts ?? { dateStyle: 'long' }).format(new Date(date));
}

/** Relative time (e.g. "il y a 2 jours") */
export function formatRelativeTime(date: string, locale = 'fr'): string {
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
    const diffMs = new Date(date).getTime() - Date.now();
    const diffDays = Math.round(diffMs / 86_400_000);

    if (Math.abs(diffDays) < 1) {
        const diffHours = Math.round(diffMs / 3_600_000);
        if (Math.abs(diffHours) < 1) {
            return rtf.format(Math.round(diffMs / 60_000), 'minute');
        }
        return rtf.format(diffHours, 'hour');
    }
    if (Math.abs(diffDays) < 30) return rtf.format(diffDays, 'day');
    if (Math.abs(diffDays) < 365) return rtf.format(Math.round(diffDays / 30), 'month');
    return rtf.format(Math.round(diffDays / 365), 'year');
}

/** Truncate a string to maxLength with ellipsis */
export function truncate(str: string, maxLength: number): string {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength - 3) + '…';
}

/** Slug-ify a string */
export function slugify(str: string): string {
    return str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

/** Get initials from a full name */
export function getInitials(name: string): string {
    return name
        .split(' ')
        .slice(0, 2)
        .map((n) => n.charAt(0).toUpperCase())
        .join('');
}

/** Check if a date is in the past */
export function isPast(date: string): boolean {
    return new Date(date) < new Date();
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}
