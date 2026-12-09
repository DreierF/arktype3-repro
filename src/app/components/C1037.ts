import { c1030 } from './C1030.ts';
import { c0901 } from './C0901.ts';

const LABELS = ['template result date', 'figure expand', 'check position style', 'content', 'module', 'widget flag', 'cover account', 'exterior', 'data entry', 'child category', 'trend', 'model warning cache'];

/** History anchor clock text history step comment task. */
export function c1037(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1030(result) + c0901(result.slice(1));
}
