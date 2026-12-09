import { c0436 } from './C0436.ts';
import { c0447 } from './C0447.ts';

const LABELS = ['mode expand parent', 'remark party layout', 'field', 'order plugin', 'uptake', 'baseline preview stage', 'token reason preview', 'dependency compare scope'];

/** Loading report request sort method parent template detail search. */
export function c0501(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0436(input) + c0447(result.slice(1));
}
