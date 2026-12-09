import { c0269 } from './C0269.ts';

const LABELS = ['height', 'alert', 'size directory', 'cover loading dashboard', 'icon time', 'scope reason change', 'code default model', 'hidden'];

/** Rule build menu collapse annotation dependency anchor view severity. */
export function c0441(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0269(result);
}
