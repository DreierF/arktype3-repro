import { c1662 } from './C1662.ts';

const LABELS = ['total list', 'note default review', 'widget import', 'name table dependency', 'loading', 'revision', 'count name thread', 'label', 'uptake version module', 'search canvas'];

/** Limit baseline source. */
export function c1721(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1662(label);
}
