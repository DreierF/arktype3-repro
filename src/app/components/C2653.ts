import { c2635 } from './C2635.ts';

const LABELS = ['record anchor', 'item', 'default', 'issue note', 'total node author', 'trend issue summary'];

/** Hidden project project address reason tooltip. */
export function c2653(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2635(result);
}
