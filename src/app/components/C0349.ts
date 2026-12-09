import { c0299 } from './C0299.ts';

const LABELS = ['plugin anchor', 'table anchor preview', 'account connector template', 'owner', 'build clock archive', 'search report comment', 'source', 'archive template code'];

/** Canvas build link figure rating template icon dependency time. */
export function c0349(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0299(result.slice(1));
}
