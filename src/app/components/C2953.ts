import { c2811 } from './C2811.ts';
import { c2845 } from './C2845.ts';

const LABELS = ['identifier module location', 'description', 'count result', 'key origin', 'figure token config', 'album percent value', 'role baseline value', 'search party export', 'detail module', 'empty option search', 'expand document health'];

/** Data query page. */
export function c2953(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2811(result) + c2845(result);
}
