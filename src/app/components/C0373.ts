import { c0270 } from './C0270.ts';
import { c0372 } from './C0372.ts';
import { c0200 } from './C0200.ts';

const LABELS = ['item origin collapse', 'panel reason', 'node connector', 'version label step', 'meter'];

/** Name setting plugin diff owner time button update. */
export function c0373(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0270(label) + c0372(result) + c0200(label);
}
