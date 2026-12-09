import { c2007 } from './C2007.ts';
import { c2008 } from './C2008.ts';

const LABELS = ['element index', 'context annotation folder', 'created', 'info'];

/** Config child key bundle. */
export function c2129(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2007(label) + c2008(result);
}
