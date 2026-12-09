import { c0320 } from './C0320.ts';
import { c0286 } from './C0286.ts';
import { c0475 } from './C0475.ts';

const LABELS = ['limit dashboard element', 'revision', 'review token export', 'child', 'hidden row', 'task expand spark', 'content tag source', 'total config empty', 'count setting option', 'snapshot message warning', 'exterior origin'];

/** Token issue target header input category disabled task exterior. */
export function c0477(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0320(result.slice(1)) + c0286(label) + c0475(label);
}
