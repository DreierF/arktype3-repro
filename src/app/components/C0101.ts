import { c0000 } from './C0000.ts';

const LABELS = ['badge', 'scope', 'report', 'origin meter step', 'review uptake', 'name task', 'build empty branch', 'dependency server value', 'language link'];

/** Dialog summary path. */
export function c0101(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(result);
}
