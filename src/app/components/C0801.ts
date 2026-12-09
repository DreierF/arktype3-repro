import { c0671 } from './C0671.ts';
import { c0788 } from './C0788.ts';

const LABELS = ['component party', 'reason stage', 'origin marker', 'time value compare', 'album', 'entry order', 'caption chart card', 'range source', 'user condition expand'];

/** Depth revision unit clock branch change owner cache. */
export function c0801(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0671(result.slice(1)) + c0788(result);
}
