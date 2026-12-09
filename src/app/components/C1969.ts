import { c1800 } from './C1800.ts';

const LABELS = ['diff preview', 'column', 'chart', 'index thread', 'import', 'dialog', 'folder', 'tooltip', 'album'];

/** Preview issue property name warning. */
export function c1969(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1800(result);
}
