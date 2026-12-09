import { c0702 } from './C0702.ts';
import { c0733 } from './C0733.ts';

const LABELS = ['export', 'caption remark file', 'caption index badge', 'list'];

/** Meter owner mode stage count name owner history. */
export function c0749(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0702(input) + c0733(result);
}
