import { c1856 } from './C1856.ts';
import { c1812 } from './C1812.ts';

const LABELS = ['directory action', 'album', 'location', 'type origin'];

/** Action language parent location summary folder check. */
export function c1869(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1856(result) + c1812(result);
}
