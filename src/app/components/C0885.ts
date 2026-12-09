import { c0850 } from './C0850.ts';
import { c0731 } from './C0731.ts';
import { c0763 } from './C0763.ts';

const LABELS = ['document log tree', 'archive', 'name', 'flag', 'dialog update', 'status table revision'];

/** Anchor bundle preview toggle. */
export function c0885(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0850(result) + c0731(label) + c0763(label);
}
