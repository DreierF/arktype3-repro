import { c0455 } from './C0455.ts';
import { c0440 } from './C0440.ts';
import { c0499 } from './C0499.ts';

const LABELS = ['comment action', 'order sort', 'button session exterior', 'name connector', 'unit scope', 'entry', 'node', 'text badge data', 'order total tag', 'percent', 'hidden report', 'baseline data line'];

/** Value layout format. */
export function c0557(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0455(result.slice(1)) + c0440(label) + c0499(result.slice(1));
}
