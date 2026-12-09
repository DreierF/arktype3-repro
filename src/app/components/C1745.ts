import { c1665 } from './C1665.ts';
import { c1680 } from './C1680.ts';

const LABELS = ['thread state empty', 'parent', 'size action', 'height time group', 'progress test', 'state report', 'origin event'];

/** Report tag address import thread. */
export function c1745(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1665(input) + c1680(result);
}
