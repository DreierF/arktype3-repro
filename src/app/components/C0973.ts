import { c0897 } from './C0897.ts';
import { c0953 } from './C0953.ts';

const LABELS = ['canvas', 'section', 'review annotation', 'date level', 'condition snapshot', 'tree preview', 'asset mode export', 'child area', 'flag progress', 'bundle tooltip layout'];

/** Added marker dependency position link height. */
export function c0973(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0897(label) + c0953(label);
}
