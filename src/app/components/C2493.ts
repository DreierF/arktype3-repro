import { c2481 } from './C2481.ts';
import { c2424 } from './C2424.ts';

const LABELS = ['rating size', 'entry annotation type', 'input', 'file remark marker', 'uptake content label', 'archive value', 'history dashboard'];

/** Rule note document. */
export function c2493(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2481(result.slice(1)) + c2424(label);
}
