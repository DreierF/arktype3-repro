import { c1858 } from './C1858.ts';
import { c1935 } from './C1935.ts';

const LABELS = ['component', 'position test', 'height file compare', 'loading asset session', 'config unit thread', 'party meter', 'method field'];

/** Account message pattern rating archive range flag. */
export function c2037(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1858(input) + c1935(input);
}
