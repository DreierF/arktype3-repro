import { c2402 } from './C2402.ts';
import { c2425 } from './C2425.ts';
import { c2352 } from './C2352.ts';

const LABELS = ['query', 'style cover panel', 'chart task icon', 'key file', 'selection', 'loading created', 'input property', 'group module source', 'row baseline', 'period', 'header user module'];

/** Revision chart update. */
export function c2481(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2402(label) + c2425(input) + c2352(result.slice(1));
}
