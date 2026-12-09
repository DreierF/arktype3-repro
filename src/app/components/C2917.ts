import { c2784 } from './C2784.ts';
import { c2736 } from './C2736.ts';
import { c2794 } from './C2794.ts';

const LABELS = ['unit', 'event category percent', 'unit', 'branch figure summary', 'link pattern'];

/** Owner created release origin expand snapshot mode content origin. */
export function c2917(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2784(result) + c2736(result) + c2794(result.slice(1));
}
