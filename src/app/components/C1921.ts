import { c1756 } from './C1756.ts';

const LABELS = ['dialog export', 'source test', 'editor', 'action value'];

/** Query tag report area. */
export function c1921(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1756(result.slice(1));
}
