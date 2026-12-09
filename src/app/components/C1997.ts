import { c1914 } from './C1914.ts';

const LABELS = ['preview compare', 'unit error diff', 'role input', 'release release path', 'info total', 'user project', 'list', 'tree', 'parent context'];

/** Badge record event import search component context search log. */
export function c1997(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1914(input);
}
