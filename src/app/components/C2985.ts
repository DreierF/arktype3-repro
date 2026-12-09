import { c2787 } from './C2787.ts';

const LABELS = ['event parent history', 'info', 'diff step reason', 'target field column', 'error figure'];

/** Branch import account rule party. */
export function c2985(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2787(result.slice(1));
}
