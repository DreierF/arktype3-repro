import { c2537 } from './C2537.ts';
import { c2578 } from './C2578.ts';
import { c2524 } from './C2524.ts';

const LABELS = ['session target component', 'task group flag', 'code added condition', 'row owner loading', 'cover', 'result header'];

/** Field period source title data change profile collapse path. */
export function c2629(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2537(result) + c2578(input) + c2524(input);
}
