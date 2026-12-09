import { c2243 } from './C2243.ts';
import { c2175 } from './C2175.ts';

const LABELS = ['title', 'mode label', 'template area order', 'tree dashboard', 'trend score'];

/** Sort health button table request. */
export function c2329(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2243(result) + c2175(input);
}
