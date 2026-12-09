import { c2743 } from './C2743.ts';

const LABELS = ['rating', 'language collapse view', 'size channel review', 'file thread', 'rating expand', 'figure result', 'export button', 'note caption thread', 'anchor area'];

/** Context reason request text toggle release baseline code. */
export function c2921(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2743(result.slice(1));
}
