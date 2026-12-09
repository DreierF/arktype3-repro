import { c2692 } from './C2692.ts';
import { c2771 } from './C2771.ts';
import { c2794 } from './C2794.ts';

const LABELS = ['tooltip card', 'request', 'compare', 'remark', 'language', 'version marker', 'filter comment', 'card error', 'exterior', 'reason widget'];

/** Header score limit tree remark. */
export function c2821(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2692(result) + c2771(label) + c2794(label);
}
