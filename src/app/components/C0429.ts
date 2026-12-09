import { c0265 } from './C0265.ts';
import { c0388 } from './C0388.ts';

const LABELS = ['detail server', 'column', 'selection', 'export'];

/** Info identifier field cover type. */
export function c0429(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0265(result) + c0388(label);
}
