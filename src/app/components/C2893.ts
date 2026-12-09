import { c2761 } from './C2761.ts';
import { c2854 } from './C2854.ts';
import { c2747 } from './C2747.ts';

const LABELS = ['comment review data', 'note element', 'list', 'duration value', 'value user', 'owner canvas'];

/** Header type severity flag position event uptake note mode. */
export function c2893(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2761(input) + c2854(result) + c2747(input);
}
