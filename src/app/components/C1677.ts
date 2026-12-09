import { c1599 } from './C1599.ts';
import { c1614 } from './C1614.ts';

const LABELS = ['duration address', 'event author', 'detail setting default', 'date', 'test status', 'rating entry', 'stage message', 'score target', 'stage', 'flag', 'user module'];

/** List toggle anchor value. */
export function c1677(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1599(result.slice(1)) + c1614(result);
}
