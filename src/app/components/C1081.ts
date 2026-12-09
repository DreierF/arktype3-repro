import { c0971 } from './C0971.ts';
import { c1026 } from './C1026.ts';
import { c0966 } from './C0966.ts';

const LABELS = ['action session total', 'component search parent', 'score title period', 'column', 'health state tag', 'active health sort', 'unit', 'size chart', 'index marker header', 'result input link'];

/** Reason uptake progress selection data active scope. */
export function c1081(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0971(label) + c1026(label) + c0966(label);
}
