import { c2862 } from './C2862.ts';

const LABELS = ['child', 'note location language', 'key button', 'style time bundle', 'panel column', 'update', 'input table hidden', 'position'];

/** Record branch child. */
export function c2969(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2862(label);
}
