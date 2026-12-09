import { c0989 } from './C0989.ts';
import { c0886 } from './C0886.ts';
import { c0919 } from './C0919.ts';

const LABELS = ['party', 'plugin', 'issue role data', 'category version menu', 'unit exterior sort', 'thread added menu', 'version state', 'figure', 'badge comment uptake', 'period setting release'];

/** Token export empty. */
export function c1065(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0989(result) + c0886(input) + c0919(label);
}
