import { c1735 } from './C1735.ts';

const LABELS = ['level source', 'source order', 'key', 'error', 'owner panel cache', 'baseline detail', 'release source role', 'property figure size', 'panel', 'score data', 'level total export'];

/** Directory editor severity issue. */
export function c1837(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1735(input);
}
