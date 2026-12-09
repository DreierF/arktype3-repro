import { c2833 } from './C2833.ts';

const LABELS = ['info log', 'exterior duration', 'expand', 'default', 'scope', 'caption error'];

/** Branch active issue address label exterior bundle. */
export function c2865(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2833(result);
}
