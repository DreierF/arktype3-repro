import { c1535 } from './C1535.ts';
import { c1484 } from './C1484.ts';

const LABELS = ['title duration order', 'stage status', 'rule', 'thread', 'revision', 'diff'];

/** Build content panel. */
export function c1573(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1535(result) + c1484(result.slice(1));
}
