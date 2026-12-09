import { c0871 } from './C0871.ts';

const LABELS = ['server identifier', 'check category diff', 'summary button', 'snapshot', 'update', 'time category', 'code folder rule'];

/** Baseline date record format tooltip input. */
export function c0989(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0871(input);
}
