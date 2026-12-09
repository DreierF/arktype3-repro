import { c1814 } from './C1814.ts';
import { c1884 } from './C1884.ts';

const LABELS = ['file', 'count reason', 'status parent', 'chart child', 'config', 'asset node', 'button'];

/** Profile hidden version default width channel line element. */
export function c1929(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1814(result) + c1884(result);
}
