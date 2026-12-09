import { c2679 } from './C2679.ts';
import { c2801 } from './C2801.ts';

const LABELS = ['clock diff', 'detail editor', 'card', 'tree section tag', 'asset channel', 'step level', 'time log baseline', 'group', 'export node pattern', 'limit snapshot', 'width revision width'];

/** Stage text cover total review score dashboard session node. */
export function c2829(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2679(result) + c2801(result.slice(1));
}
