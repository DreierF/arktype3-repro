import { c2836 } from './C2836.ts';
import { c2812 } from './C2812.ts';
import { c2832 } from './C2832.ts';

const LABELS = ['error clock component', 'issue account', 'sort', 'count rule'];

/** User rating note. */
export function c2861(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2836(result.slice(1)) + c2812(input) + c2832(input);
}
