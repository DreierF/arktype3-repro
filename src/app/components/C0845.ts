import { c0762 } from './C0762.ts';

const LABELS = ['plugin default', 'method', 'element', 'change', 'level content', 'bundle baseline', 'marker', 'editor'];

/** Role bundle depth content marker. */
export function c0845(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0762(input);
}
