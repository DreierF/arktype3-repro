import { c0788 } from './C0788.ts';
import { c0647 } from './C0647.ts';

const LABELS = ['account total filter', 'index depth', 'review', 'column title address', 'limit preview code'];

/** Info total title method dependency address. */
export function c0809(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0788(label) + c0647(result.slice(1));
}
