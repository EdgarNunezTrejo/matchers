import type { Match } from '@/types/api';

const sameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: false });

/** "Today", "Tomorrow" or "Sat, Oct 14". */
export const formatDay = (iso: string) => {
    const d = new Date(iso);
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    if (sameDay(d, today)) return 'Today';
    if (sameDay(d, tomorrow)) return 'Tomorrow';
    return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
};

/** "Dec 12". */
export const formatShortDate = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, { month: 'short', day: '2-digit' });

/** Minutes since kick-off for live matches, e.g. "72'". */
export const liveMinute = (match: Match) => {
    if (match.status !== 'InProgress' || !match.startedAt) return null;
    const minutes = Math.max(0, Math.floor((Date.now() - new Date(match.startedAt).getTime()) / 60_000));
    return `${minutes}'`;
};

export const initials = (name: string) =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0]!.toUpperCase())
        .join('');

export const isUpcoming = (m: Match) => m.status === 'Scheduled' || m.status === 'InProgress';

export const ordinal = (n: number) => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
};
