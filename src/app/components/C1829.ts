import { c1798 } from './C1798.ts';

const LABELS = ['language', 'change dashboard', 'period parent model', 'count health', 'category build asset', 'total description file'];

/** Log scope empty. */
export function c1829(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1798(result);
}
