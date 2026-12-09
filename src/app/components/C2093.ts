import { c2035 } from './C2035.ts';

const LABELS = ['item', 'view', 'message context pattern', 'tooltip anchor version', 'trend', 'label owner'];

/** Rating loading report input release identifier. */
export function c2093(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2035(label);
}
