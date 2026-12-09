import { c1763 } from './C1763.ts';
import { c1772 } from './C1772.ts';
import { c1707 } from './C1707.ts';

const LABELS = ['index', 'message task', 'origin row', 'path page reason', 'snapshot style', 'log', 'item badge', 'progress change component'];

/** Source origin disabled. */
export function c1789(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1763(label) + c1772(result) + c1707(label);
}
