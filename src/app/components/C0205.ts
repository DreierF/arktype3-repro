import { c0131 } from './C0131.ts';
import { c0007 } from './C0007.ts';

const LABELS = ['added', 'depth', 'search text filter', 'toggle', 'change', 'server chart height', 'asset link', 'sort'];

/** Selection report project. */
export function c0205(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0131(result.slice(1)) + c0007(result);
}
