import { c0996 } from './C0996.ts';

const LABELS = ['name build', 'warning source', 'input diff', 'order', 'pattern sort bundle', 'condition session version', 'status warning scope', 'input height', 'expand'];

/** Entry panel unit owner. */
export function c1057(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0996(result.slice(1));
}
