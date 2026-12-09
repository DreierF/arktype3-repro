import { c2580 } from './C2580.ts';
import { c2705 } from './C2705.ts';
import { c2692 } from './C2692.ts';

const LABELS = ['asset', 'baseline', 'caption section', 'detail view'];

/** Preview period message issue percent default import state. */
export function c2725(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2580(result.slice(1)) + c2705(input) + c2692(result);
}
