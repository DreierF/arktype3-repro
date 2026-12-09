import { c0386 } from './C0386.ts';

const LABELS = ['panel group meter', 'diff summary step', 'tree location template', 'plugin', 'setting document query', 'size content', 'tree text'];

/** Collapse property preview rating disabled pattern compare. */
export function c0573(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0386(label);
}
