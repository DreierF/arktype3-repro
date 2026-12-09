import { c1661 } from './C1661.ts';
import { c1670 } from './C1670.ts';

const LABELS = ['test', 'text rule style', 'method', 'node summary', 'link', 'token import duration', 'loading percent default', 'total style', 'state', 'export report'];

/** Request compare marker thread project note stage. */
export function c1693(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1661(label) + c1670(result);
}
