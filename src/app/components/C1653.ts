import { c1626 } from './C1626.ts';
import { c1624 } from './C1624.ts';

const LABELS = ['toggle', 'party area source', 'test size', 'uptake marker', 'format project', 'chart file selection', 'loading', 'line default remark'];

/** History card import cache. */
export function c1653(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1626(input) + c1624(input);
}
