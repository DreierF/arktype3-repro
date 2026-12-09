import { c1721 } from './C1721.ts';
import { c1734 } from './C1734.ts';

const LABELS = ['dependency preview figure', 'element parent', 'anchor preview origin', 'user record', 'preview anchor content', 'file'];

/** Meter figure branch. */
export function c1797(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1721(result.slice(1)) + c1734(result);
}
