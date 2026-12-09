import { c1391 } from './C1391.ts';

const LABELS = ['review bundle', 'uptake', 'input area', 'test group', 'list', 'action description', 'range link type'];

/** Origin depth widget test. */
export function c1565(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1391(result.slice(1));
}
