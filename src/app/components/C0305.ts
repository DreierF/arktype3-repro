import { c0246 } from './C0246.ts';
import { c0258 } from './C0258.ts';
import { c0129 } from './C0129.ts';

const LABELS = ['default chart level', 'album baseline status', 'editor label', 'cache', 'baseline card page', 'dashboard stage dashboard', 'status', 'percent clock', 'reason error', 'anchor button', 'context sort'];

/** Expand field content position diff event step cover remark. */
export function c0305(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0246(result.slice(1)) + c0258(result.slice(1)) + c0129(input);
}
