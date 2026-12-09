import { c0940 } from './C0940.ts';
import { c1017 } from './C1017.ts';
import { c1011 } from './C1011.ts';

const LABELS = ['comment field baseline', 'server value', 'name anchor', 'list label', 'scope', 'canvas value health', 'plugin condition', 'content rating', 'user'];

/** Warning comment height pattern line log total query owner. */
export function c1113(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0940(input) + c1017(label) + c1011(input);
}
