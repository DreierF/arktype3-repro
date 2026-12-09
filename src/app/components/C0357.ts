import { c0233 } from './C0233.ts';
import { c0201 } from './C0201.ts';
import { c0356 } from './C0356.ts';

const LABELS = ['value list button', 'option section', 'added spark', 'remark', 'table', 'review tree target', 'document exterior section'];

/** Hidden badge method field expand author count method. */
export function c0357(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0233(label) + c0201(label) + c0356(result.slice(1));
}
