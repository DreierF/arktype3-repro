import { c1736 } from './C1736.ts';
import { c1718 } from './C1718.ts';
import { c1709 } from './C1709.ts';

const LABELS = ['link content order', 'info', 'badge score', 'size report', 'change size', 'format revision export'];

/** Section config title author header. */
export function c1833(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1736(result) + c1718(result) + c1709(result);
}
