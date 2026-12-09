import { c0958 } from './C0958.ts';
import { c0890 } from './C0890.ts';

const LABELS = ['item', 'check', 'dashboard format row', 'label', 'panel', 'version', 'info', 'token', 'rating', 'position'];

/** Warning tooltip review. */
export function c1017(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0958(result.slice(1)) + c0890(result);
}
