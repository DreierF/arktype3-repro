import { c1569 } from './C1569.ts';

const LABELS = ['area report', 'token info', 'model diff template', 'date', 'table export model', 'data note', 'config table log', 'flag', 'plugin'];

/** Note server disabled. */
export function c1593(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1569(label);
}
