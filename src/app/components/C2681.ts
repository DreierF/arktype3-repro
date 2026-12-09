import { c2512 } from './C2512.ts';

const LABELS = ['query clock plugin', 'snapshot', 'height mode', 'percent', 'event', 'diff', 'thread node version'];

/** Spark summary button toggle remark info panel step. */
export function c2681(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2512(result);
}
