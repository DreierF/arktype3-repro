import { c0384 } from './C0384.ts';
import { c0444 } from './C0444.ts';

const LABELS = ['author branch status', 'context list', 'selection format', 'format record address', 'index toggle'];

/** Search duration release. */
export function c0553(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0384(label) + c0444(label);
}
