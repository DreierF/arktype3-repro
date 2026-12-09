import { c0428 } from './C0428.ts';

const LABELS = ['language baseline', 'language loading', 'entry', 'action plugin', 'report parent', 'preview identifier', 'compare view range'];

/** Empty toggle update. */
export function c0489(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0428(result);
}
