import { c1156 } from './C1156.ts';

const LABELS = ['cover', 'collapse', 'area token condition', 'issue owner model', 'info model', 'icon menu', 'filter party check', 'layout cache', 'row', 'snapshot tag', 'preview'];

/** Event album context review expand bundle archive. */
export function c1165(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1156(input);
}
