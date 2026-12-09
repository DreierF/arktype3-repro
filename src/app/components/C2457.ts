import { c2372 } from './C2372.ts';
import { c2293 } from './C2293.ts';

const LABELS = ['duration annotation', 'label search', 'stage session module', 'time format release'];

/** Collapse meter entry area snapshot size. */
export function c2457(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2372(result) + c2293(result.slice(1));
}
