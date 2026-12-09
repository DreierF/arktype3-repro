import { c0517 } from './C0517.ts';
import { c0543 } from './C0543.ts';

const LABELS = ['state account', 'setting element spark', 'order input page', 'section', 'search', 'profile'];

/** Icon reason property error. */
export function c0613(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0517(result.slice(1)) + c0543(input);
}
