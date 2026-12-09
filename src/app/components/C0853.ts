import { c0756 } from './C0756.ts';

const LABELS = ['owner document meter', 'session source', 'table', 'scope step limit', 'message', 'tooltip node', 'child rule', 'owner data project'];

/** Search update format profile area version. */
export function c0853(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0756(result);
}
