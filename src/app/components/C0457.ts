import { c0410 } from './C0410.ts';

const LABELS = ['menu dialog', 'selection change', 'label', 'comment style', 'detail cache', 'height unit', 'role count'];

/** Meter element order duration report report. */
export function c0457(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0410(result.slice(1));
}
