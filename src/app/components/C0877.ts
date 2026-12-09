import { c0771 } from './C0771.ts';
import { c0774 } from './C0774.ts';
import { c0829 } from './C0829.ts';

const LABELS = ['context diff time', 'server', 'area line width', 'file', 'group address path', 'node pattern style', 'empty', 'property album date', 'step cache'];

/** Limit check added clock node range author hidden role. */
export function c0877(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0771(input) + c0774(label) + c0829(result.slice(1));
}
