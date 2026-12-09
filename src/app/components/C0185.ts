import { c0124 } from './C0124.ts';
import { c0105 } from './C0105.ts';
import { c0051 } from './C0051.ts';

const LABELS = ['cache', 'search dashboard figure', 'unit remark', 'update', 'position', 'sort created session', 'data template', 'sort clock', 'option depth', 'link'];

/** Project warning export style widget tree summary spark info. */
export function c0185(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0124(label) + c0105(result) + c0051(result);
}
