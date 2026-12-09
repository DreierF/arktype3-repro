import { c1332 } from './C1332.ts';
import { c1441 } from './C1441.ts';
import { c1371 } from './C1371.ts';

const LABELS = ['log', 'child album order', 'date connector release', 'author'];

/** Uptake detail added diff icon width query. */
export function c1465(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1332(result) + c1441(input) + c1371(result.slice(1));
}
