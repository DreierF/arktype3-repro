import { c1519 } from './C1519.ts';
import { c1402 } from './C1402.ts';

const LABELS = ['key summary progress', 'meter text', 'release', 'action score rating', 'update', 'baseline project', 'account', 'source', 'export', 'sort item tag', 'address report icon', 'text style list'];

/** Cache anchor error. */
export function c1581(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1519(label) + c1402(result);
}
