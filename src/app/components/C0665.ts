import { c0599 } from './C0599.ts';
import { c0571 } from './C0571.ts';

const LABELS = ['profile clock option', 'marker', 'editor snapshot', 'item', 'reason', 'issue project default', 'sort badge empty', 'cover collapse user', 'target', 'server meter node', 'search child'];

/** View figure config reason editor. */
export function c0665(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0599(input) + c0571(input);
}
