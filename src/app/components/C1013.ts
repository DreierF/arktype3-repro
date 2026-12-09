import { c0826 } from './C0826.ts';
import { c0838 } from './C0838.ts';
import { c0969 } from './C0969.ts';

const LABELS = ['note', 'review reason parent', 'tree index asset', 'issue', 'template', 'source language', 'profile bundle', 'order', 'rating', 'key event', 'task'];

/** Health input baseline origin option. */
export function c1013(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0826(input) + c0838(input) + c0969(result.slice(1));
}
