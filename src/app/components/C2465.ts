import { c2290 } from './C2290.ts';
import { c2292 } from './C2292.ts';
import { c2442 } from './C2442.ts';

const LABELS = ['progress', 'detail', 'anchor', 'total condition dashboard', 'data', 'file', 'comment', 'entry', 'plugin config token', 'default'];

/** Message exterior location query period loading type. */
export function c2465(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2290(result.slice(1)) + c2292(label) + c2442(result.slice(1));
}
