import { c1501 } from './C1501.ts';
import { c1599 } from './C1599.ts';

const LABELS = ['account revision', 'page', 'duration date', 'count tooltip task'];

/** Date column range hidden parent target node list directory. */
export function c1669(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1501(label) + c1599(input);
}
