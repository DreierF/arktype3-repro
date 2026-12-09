import { c0347 } from './C0347.ts';
import { c0354 } from './C0354.ts';
import { c0391 } from './C0391.ts';

const LABELS = ['origin snapshot', 'compare', 'hidden owner review', 'branch origin date', 'report step'];

/** Remark role panel period style. */
export function c0461(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0347(result) + c0354(label) + c0391(input);
}
