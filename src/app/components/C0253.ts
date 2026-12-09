import { c0179 } from './C0179.ts';
import { c0102 } from './C0102.ts';
import { c0212 } from './C0212.ts';

const LABELS = ['action created property', 'table owner spark', 'tag connector', 'info', 'method', 'tree title collapse', 'release document', 'source info', 'selection note preview'];

/** Toggle uptake session marker progress model. */
export function c0253(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0179(input) + c0102(result) + c0212(result);
}
