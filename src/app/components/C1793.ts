import { c1672 } from './C1672.ts';
import { c1752 } from './C1752.ts';

const LABELS = ['tree compare badge', 'description data step', 'reason', 'remark', 'cover name'];

/** Caption menu cache node. */
export function c1793(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1672(input) + c1752(result);
}
