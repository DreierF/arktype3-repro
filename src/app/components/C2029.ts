import { c1899 } from './C1899.ts';

const LABELS = ['album baseline', 'error rule', 'change', 'time history', 'role document health'];

/** Search language issue file note chart model content. */
export function c2029(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1899(result.slice(1));
}
