import { c1654 } from './C1654.ts';
import { c1582 } from './C1582.ts';
import { c1628 } from './C1628.ts';

const LABELS = ['dialog result header', 'tag', 'test', 'date text', 'origin release flag', 'diff', 'description note context', 'bundle history order', 'description'];

/** Snapshot template duration. */
export function c1781(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1654(result) + c1582(result.slice(1)) + c1628(result.slice(1));
}
