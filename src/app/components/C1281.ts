import { c1236 } from './C1236.ts';
import { c1087 } from './C1087.ts';

const LABELS = ['review', 'time collapse stage', 'compare', 'row section', 'dashboard line total'];

/** Bundle setting owner snapshot branch. */
export function c1281(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1236(input) + c1087(result.slice(1));
}
