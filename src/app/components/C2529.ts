import { c2395 } from './C2395.ts';
import { c2372 } from './C2372.ts';
import { c2457 } from './C2457.ts';

const LABELS = ['panel meter section', 'label', 'menu content baseline', 'branch setting style', 'widget empty sort', 'action'];

/** Item duration width column format order baseline. */
export function c2529(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2395(result.slice(1)) + c2372(result) + c2457(result.slice(1));
}
