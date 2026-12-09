import { c2201 } from './C2201.ts';

const LABELS = ['record history', 'key column', 'active dependency list', 'card remark', 'template annotation', 'bundle', 'source query', 'filter scope', 'asset description'];

/** Task component plugin tag input condition date user. */
export function c2389(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2201(label);
}
