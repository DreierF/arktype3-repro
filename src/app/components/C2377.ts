import { c2294 } from './C2294.ts';
import { c2217 } from './C2217.ts';
import { c2223 } from './C2223.ts';

const LABELS = ['mode', 'name', 'tooltip content connector', 'rating'];

/** Mode revision health node uptake album toggle revision. */
export function c2377(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2294(result) + c2217(result) + c2223(result);
}
