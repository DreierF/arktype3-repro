import { c1829 } from './C1829.ts';

const LABELS = ['value server', 'cover toggle', 'alert layout', 'diff', 'identifier'];

/** Node rule party. */
export function c1965(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1829(result);
}
