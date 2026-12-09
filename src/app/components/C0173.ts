import { c0134 } from './C0134.ts';
import { c0072 } from './C0072.ts';

const LABELS = ['filter dialog', 'thread cache label', 'field remark channel', 'version category comment'];

/** Percent remark key module album. */
export function c0173(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0134(result) + c0072(label);
}
