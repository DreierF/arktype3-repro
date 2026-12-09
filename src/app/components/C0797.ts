import { c0760 } from './C0760.ts';

const LABELS = ['context info hidden', 'position', 'role', 'query property status'];

/** Method name reason width comment health. */
export function c0797(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0760(result.slice(1));
}
