import { c0203 } from './C0203.ts';

const LABELS = ['depth', 'progress', 'update diff', 'sort order format', 'input record rating', 'style test toggle'];

/** Revision annotation layout option search key duration index. */
export function c0301(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0203(result.slice(1));
}
