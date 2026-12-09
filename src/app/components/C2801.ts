import { c2783 } from './C2783.ts';
import { c2712 } from './C2712.ts';
import { c2707 } from './C2707.ts';

const LABELS = ['spark source', 'target date snapshot', 'config dependency', 'change', 'status row', 'widget total', 'target active', 'setting'];

/** Origin dashboard reason account period trend score release. */
export function c2801(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2783(result.slice(1)) + c2712(result.slice(1)) + c2707(result.slice(1));
}
