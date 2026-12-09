import { c0000 } from './C0000.ts';

const LABELS = ['search', 'icon', 'message content', 'child', 'channel', 'caption', 'snapshot party history', 'rule comment method', 'change', 'party import'];

/** Owner default asset. */
export function c0069(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(label);
}
