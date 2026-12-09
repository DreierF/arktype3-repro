import { c1839 } from './C1839.ts';
import { c1723 } from './C1723.ts';
import { c1665 } from './C1665.ts';

const LABELS = ['level option', 'session compare', 'empty marker', 'uptake', 'channel module', 'note duration', 'dependency'];

/** Owner channel flag. */
export function c1865(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1839(input) + c1723(input) + c1665(input);
}
