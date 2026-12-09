import { c1826 } from './C1826.ts';
import { c1700 } from './C1700.ts';
import { c1894 } from './C1894.ts';

const LABELS = ['time', 'file compare', 'action', 'score', 'area element', 'comment collapse default', 'path flag', 'row', 'option name', 'diff area cover'];

/** Score list size active section revision album. */
export function c1897(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1826(label) + c1700(result) + c1894(input);
}
