import { c0740 } from './C0740.ts';

const LABELS = ['area owner', 'target', 'diff', 'figure'];

/** Rule plugin step status. */
export function c0889(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0740(label);
}
