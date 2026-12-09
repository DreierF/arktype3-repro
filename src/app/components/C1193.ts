import { c1179 } from './C1179.ts';
import { c1171 } from './C1171.ts';

const LABELS = ['message active', 'project setting menu', 'review setting', 'collapse history info', 'role check', 'page', 'key report entry', 'row owner', 'code error', 'field review', 'page channel'];

/** Owner folder warning item. */
export function c1193(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1179(input) + c1171(input);
}
