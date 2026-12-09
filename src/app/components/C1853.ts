import { c1734 } from './C1734.ts';

const LABELS = ['label', 'dependency', 'bundle owner message', 'button dependency stage', 'width', 'added option figure'];

/** Token child level default. */
export function c1853(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1734(input);
}
