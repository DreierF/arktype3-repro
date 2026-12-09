import { c1888 } from './C1888.ts';
import { c1855 } from './C1855.ts';
import { c1881 } from './C1881.ts';

const LABELS = ['content error compare', 'cache parent', 'child cover', 'task folder section', 'author', 'time'];

/** Header context report rule sort party name import role. */
export function c1985(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1888(input) + c1855(result.slice(1)) + c1881(label);
}
