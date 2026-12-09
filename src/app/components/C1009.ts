import { c0840 } from './C0840.ts';

const LABELS = ['property period', 'warning', 'log option thread', 'revision', 'diff default'];

/** Role test code origin rule. */
export function c1009(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0840(result);
}
