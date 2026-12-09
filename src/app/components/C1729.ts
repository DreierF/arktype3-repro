import { c1556 } from './C1556.ts';
import { c1576 } from './C1576.ts';
import { c1710 } from './C1710.ts';

const LABELS = ['model item history', 'badge', 'note card', 'message error', 'compare language role', 'duration content', 'header', 'created album', 'target health change', 'update description account', 'log request', 'time data'];

/** Column bundle preview range party. */
export function c1729(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1556(input) + c1576(result.slice(1)) + c1710(input);
}
