import { c2222 } from './C2222.ts';
import { c2175 } from './C2175.ts';

const LABELS = ['cover', 'language expand', 'filter snapshot baseline', 'input'];

/** Default revision button dialog item input uptake clock channel. */
export function c2321(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2222(input) + c2175(label);
}
