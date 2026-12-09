import { c0401 } from './C0401.ts';
import { c0397 } from './C0397.ts';

const LABELS = ['total depth', 'info token', 'warning template reason', 'style name row'];

/** Added icon flag pattern project caption. */
export function c0493(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0401(result) + c0397(input);
}
