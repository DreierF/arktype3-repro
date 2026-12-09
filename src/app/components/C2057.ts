import { c1865 } from './C1865.ts';
import { c1969 } from './C1969.ts';
import { c2013 } from './C2013.ts';

const LABELS = ['entry index log', 'condition source', 'health style', 'session'];

/** Added title info. */
export function c2057(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1865(input) + c1969(input) + c2013(label);
}
