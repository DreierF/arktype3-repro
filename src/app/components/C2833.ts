import { c2745 } from './C2745.ts';

const LABELS = ['field role', 'file archive', 'depth', 'editor', 'canvas title report', 'address progress context', 'compare party', 'figure menu'];

/** Header server default name release target dashboard row asset. */
export function c2833(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2745(result.slice(1));
}
