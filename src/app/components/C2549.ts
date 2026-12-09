import { c2447 } from './C2447.ts';
import { c2475 } from './C2475.ts';
import { c2437 } from './C2437.ts';

const LABELS = ['duration stage', 'branch', 'context parent badge', 'table hidden'];

/** Layout menu location reason count trend type dependency. */
export function c2549(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2447(result) + c2475(input) + c2437(result);
}
