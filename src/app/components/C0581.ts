import { c0455 } from './C0455.ts';
import { c0533 } from './C0533.ts';

const LABELS = ['warning check', 'module', 'review asset', 'area'];

/** Toggle build figure directory origin card. */
export function c0581(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0455(result.slice(1)) + c0533(result.slice(1));
}
