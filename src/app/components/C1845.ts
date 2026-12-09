import { c1662 } from './C1662.ts';
import { c1646 } from './C1646.ts';

const LABELS = ['view query', 'plugin party', 'editor category', 'line origin empty', 'size', 'source'];

/** Tooltip default info asset compare dependency default stage. */
export function c1845(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1662(label) + c1646(result.slice(1));
}
