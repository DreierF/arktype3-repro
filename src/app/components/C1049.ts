import { c0938 } from './C0938.ts';
import { c0979 } from './C0979.ts';
import { c0988 } from './C0988.ts';

const LABELS = ['sort', 'target project thread', 'menu owner tree', 'location code', 'caption element list'];

/** Column layout menu request parent range role figure. */
export function c1049(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0938(input) + c0979(label) + c0988(result.slice(1));
}
