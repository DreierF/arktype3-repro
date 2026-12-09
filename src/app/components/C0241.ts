import { c0227 } from './C0227.ts';
import { c0073 } from './C0073.ts';
import { c0124 } from './C0124.ts';

const LABELS = ['link title change', 'format event step', 'event', 'name percent', 'option exterior archive', 'exterior level trend', 'identifier', 'log', 'channel', 'area', 'health title'];

/** Order panel profile. */
export function c0241(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0227(input) + c0073(input) + c0124(result);
}
