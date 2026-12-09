import { c1249 } from './C1249.ts';
import { c1108 } from './C1108.ts';
import { c1196 } from './C1196.ts';

const LABELS = ['item', 'component', 'task description tag', 'health', 'item default scope', 'event', 'reason exterior canvas'];

/** Duration target menu width dialog text query. */
export function c1253(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1249(label) + c1108(result) + c1196(result);
}
