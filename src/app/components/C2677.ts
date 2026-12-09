import { c2581 } from './C2581.ts';
import { c2626 } from './C2626.ts';

const LABELS = ['chart depth', 'trend', 'expand', 'button', 'size comment', 'report date', 'mode sort'];

/** Group dashboard profile annotation source range reason. */
export function c2677(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2581(input) + c2626(result);
}
