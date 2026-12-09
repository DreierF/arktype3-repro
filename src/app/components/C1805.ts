import { c1668 } from './C1668.ts';
import { c1618 } from './C1618.ts';

const LABELS = ['channel section default', 'layout action diff', 'document', 'tooltip', 'selection level'];

/** Identifier asset template bundle query info parent report warning. */
export function c1805(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1668(label) + c1618(label);
}
