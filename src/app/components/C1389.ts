import { c1278 } from './C1278.ts';
import { c1279 } from './C1279.ts';
import { c1266 } from './C1266.ts';

const LABELS = ['connector server record', 'anchor', 'collapse', 'thread', 'code condition', 'size key position', 'request', 'cache', 'alert'];

/** Selection reason error reason author category height update layout. */
export function c1389(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1278(result) + c1279(input) + c1266(result);
}
