import { c0583 } from './C0583.ts';

const LABELS = ['archive template test', 'task', 'release', 'index anchor count', 'build state', 'message', 'thread', 'model'];

/** Marker cache rating group import total code. */
export function c0673(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0583(label);
}
