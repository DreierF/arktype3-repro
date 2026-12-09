import { c0486 } from './C0486.ts';
import { c0554 } from './C0554.ts';

const LABELS = ['default dialog request', 'release property view', 'detail', 'child period card'];

/** Condition option button note section menu connector dialog label. */
export function c0657(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0486(result) + c0554(result.slice(1));
}
