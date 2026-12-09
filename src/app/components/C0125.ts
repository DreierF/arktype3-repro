import { c0000 } from './C0000.ts';
import { c0095 } from './C0095.ts';

const LABELS = ['dialog project element', 'status node', 'expand panel data', 'table', 'author tag', 'thread summary session', 'element path link', 'sort header tooltip'];

/** Filter compare input property export. */
export function c0125(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(input) + c0095(label);
}
