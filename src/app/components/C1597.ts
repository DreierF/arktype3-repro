import { c1551 } from './C1551.ts';
import { c1450 } from './C1450.ts';
import { c1424 } from './C1424.ts';

const LABELS = ['report', 'list uptake caption', 'account history owner', 'added duration', 'severity', 'log', 'task', 'record', 'preview filter', 'source import', 'canvas trend log'];

/** Scope added account percent. */
export function c1597(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1551(result.slice(1)) + c1450(input) + c1424(label);
}
