import { c0122 } from './C0122.ts';
import { c0210 } from './C0210.ts';
import { c0110 } from './C0110.ts';

const LABELS = ['description method diff', 'entry module', 'description', 'section table icon', 'project report', 'plugin'];

/** Level row loading figure info view scope. */
export function c0257(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0122(input) + c0210(result) + c0110(result);
}
