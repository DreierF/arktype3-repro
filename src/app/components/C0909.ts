import { c0836 } from './C0836.ts';
import { c0773 } from './C0773.ts';

const LABELS = ['party', 'album request diff', 'link state marker', 'model header', 'badge score dashboard', 'total'];

/** Record description snapshot request button. */
export function c0909(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0836(input) + c0773(result.slice(1));
}
