import { c0023 } from './C0023.ts';
import { c0107 } from './C0107.ts';

const LABELS = ['dashboard', 'reason chart user', 'size', 'empty folder section', 'marker panel', 'action rule default', 'detail', 'filter', 'snapshot line reason'];

/** Text canvas file project plugin exterior setting. */
export function c0193(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0023(result) + c0107(label);
}
