import { c1592 } from './C1592.ts';

const LABELS = ['author layout', 'depth plugin dashboard', 'key', 'marker rule table', 'icon level'];

/** List severity default. */
export function c1657(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1592(input);
}
