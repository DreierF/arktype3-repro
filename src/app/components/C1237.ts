import { c1174 } from './C1174.ts';

const LABELS = ['figure', 'added count history', 'field', 'expand'];

/** Percent button bundle dependency test. */
export function c1237(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1174(input);
}
