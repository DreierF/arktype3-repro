import { c0069 } from './C0069.ts';
import { c0036 } from './C0036.ts';

const LABELS = ['total test', 'item release element', 'panel option limit', 'template diff', 'mode search tree'];

/** Report path name tag active child percent page layout. */
export function c0077(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0069(result) + c0036(result);
}
