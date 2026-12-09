import { c0358 } from './C0358.ts';
import { c0310 } from './C0310.ts';

const LABELS = ['channel', 'export depth', 'index connector', 'level folder', 'detail depth'];

/** Review message added alert step property tag. */
export function c0385(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0358(label) + c0310(input);
}
