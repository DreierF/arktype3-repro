import { c2674 } from './C2674.ts';

const LABELS = ['model mode name', 'connector', 'clock', 'event context', 'comment owner context', 'date', 'element task', 'level loading field', 'clock', 'snapshot method range'];

/** Icon source bundle module code line. */
export function c2733(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2674(result);
}
