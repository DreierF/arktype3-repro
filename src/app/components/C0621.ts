import { c0468 } from './C0468.ts';
import { c0612 } from './C0612.ts';

const LABELS = ['session', 'icon detail view', 'line', 'source test', 'change'];

/** Total index action source. */
export function c0621(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0468(result.slice(1)) + c0612(input);
}
