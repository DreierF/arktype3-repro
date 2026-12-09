import { c2181 } from './C2181.ts';

const LABELS = ['diff anchor', 'file', 'trend summary', 'level location', 'entry export preview'];

/** Status period preview name document. */
export function c2325(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2181(label);
}
