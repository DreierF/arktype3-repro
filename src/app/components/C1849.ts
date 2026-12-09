import { c1697 } from './C1697.ts';

const LABELS = ['search status', 'setting description', 'tag', 'total order task'];

/** Directory compare card cache caption target summary sort. */
export function c1849(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1697(result);
}
