import { c0690 } from './C0690.ts';
import { c0834 } from './C0834.ts';

const LABELS = ['format', 'profile', 'value', 'rating change', 'language expand'];

/** Area sort added child child component collapse. */
export function c0865(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0690(label) + c0834(result.slice(1));
}
