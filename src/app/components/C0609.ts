import { c0473 } from './C0473.ts';
import { c0542 } from './C0542.ts';
import { c0529 } from './C0529.ts';

const LABELS = ['icon', 'category health', 'exterior option', 'remark parent path', 'flag', 'error hidden format', 'health', 'comment format layout'];

/** Message anchor alert review title target detail branch. */
export function c0609(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0473(label) + c0542(result) + c0529(result.slice(1));
}
