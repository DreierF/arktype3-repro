import { c1308 } from './C1308.ts';

const LABELS = ['issue section party', 'mode description column', 'author', 'message', 'icon label', 'address label', 'description'];

/** Compare import duration. */
export function c1325(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1308(label);
}
