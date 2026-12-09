import { c2573 } from './C2573.ts';
import { c2636 } from './C2636.ts';
import { c2705 } from './C2705.ts';

const LABELS = ['build', 'added collapse result', 'directory', 'index', 'tag button', 'marker range', 'branch'];

/** Dashboard limit account detail node. */
export function c2709(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2573(result) + c2636(input) + c2705(input);
}
