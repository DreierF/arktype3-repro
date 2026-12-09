import { c2283 } from './C2283.ts';
import { c2268 } from './C2268.ts';

const LABELS = ['event', 'log issue', 'source document time', 'title warning'];

/** Collapse node query. */
export function c2285(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2283(label) + c2268(result.slice(1));
}
