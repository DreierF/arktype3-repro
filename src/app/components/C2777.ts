import { c2680 } from './C2680.ts';
import { c2633 } from './C2633.ts';

const LABELS = ['severity alert parent', 'count detail', 'table spark', 'project card table', 'percent row', 'health', 'reason', 'owner account', 'total parent', 'input bundle status'];

/** Author value preview record line annotation collapse label cache. */
export function c2777(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2680(label) + c2633(result.slice(1));
}
