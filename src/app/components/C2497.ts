import { c2425 } from './C2425.ts';
import { c2492 } from './C2492.ts';

const LABELS = ['alert badge loading', 'mode icon', 'tag remark', 'field item setting', 'panel chart'];

/** Project area message log. */
export function c2497(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2425(label) + c2492(result.slice(1));
}
