import { c2212 } from './C2212.ts';
import { c2223 } from './C2223.ts';
import { c2180 } from './C2180.ts';

const LABELS = ['table view archive', 'thread', 'chart', 'error', 'expand mode', 'cache table scope', 'template title', 'report thread', 'filter baseline', 'node'];

/** Depth account component sort. */
export function c2241(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2212(input) + c2223(result.slice(1)) + c2180(result.slice(1));
}
