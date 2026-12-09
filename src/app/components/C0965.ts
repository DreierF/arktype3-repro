import { c0852 } from './C0852.ts';
import { c0813 } from './C0813.ts';
import { c0883 } from './C0883.ts';

const LABELS = ['component account', 'area', 'revision', 'result period field', 'period compare search', 'snapshot tooltip', 'menu code collapse', 'issue editor type', 'snapshot message', 'server change build', 'duration'];

/** Size name limit baseline width. */
export function c0965(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0852(result.slice(1)) + c0813(result.slice(1)) + c0883(input);
}
