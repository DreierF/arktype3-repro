import { c1367 } from './C1367.ts';

const LABELS = ['summary parent', 'marker rule test', 'server', 'step detail action', 'error summary', 'active step style'];

/** Channel thread summary page location filter context dashboard layout. */
export function c1409(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1367(result.slice(1));
}
