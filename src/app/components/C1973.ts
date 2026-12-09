import { c1967 } from './C1967.ts';
import { c1829 } from './C1829.ts';
import { c1899 } from './C1899.ts';

const LABELS = ['branch table document', 'issue', 'tag', 'connector source text', 'index', 'scope branch', 'description', 'health score test', 'icon area', 'cover', 'card', 'name badge comment'];

/** Disabled state index thread import file expand total. */
export function c1973(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1967(input) + c1829(result.slice(1)) + c1899(label);
}
