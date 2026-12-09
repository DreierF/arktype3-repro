import { c2543 } from './C2543.ts';

const LABELS = ['size user section', 'remark', 'category remark', 'alert', 'import config', 'layout server', 'reason setting directory', 'cover'];

/** Exterior server meter list label order description config. */
export function c2657(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2543(label);
}
