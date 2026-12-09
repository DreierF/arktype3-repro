import { c0594 } from './C0594.ts';
import { c0692 } from './C0692.ts';
import { c0723 } from './C0723.ts';

const LABELS = ['canvas', 'stage collapse', 'check input range', 'compare export toggle', 'status description', 'marker test description', 'panel toggle import', 'message', 'label scope view', 'search address health'];

/** Canvas date baseline. */
export function c0733(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0594(result.slice(1)) + c0692(result) + c0723(result);
}
