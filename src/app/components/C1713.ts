import { c1624 } from './C1624.ts';
import { c1700 } from './C1700.ts';

const LABELS = ['node', 'marker remark document', 'server', 'filter figure', 'build chart option', 'default archive query', 'preview', 'category dashboard', 'address'];

/** User release element caption owner. */
export function c1713(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1624(label) + c1700(input);
}
