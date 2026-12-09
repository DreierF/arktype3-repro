import { c1273 } from './C1273.ts';
import { c1166 } from './C1166.ts';

const LABELS = ['config', 'task width', 'dashboard', 'size project area', 'profile album', 'role toggle tree', 'health party project', 'project', 'row name code', 'comment', 'expand', 'anchor address'];

/** Location input info preview preview expand card. */
export function c1309(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1273(input) + c1166(label);
}
