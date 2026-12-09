import { c1012 } from './C1012.ts';
import { c1088 } from './C1088.ts';
import { c1095 } from './C1095.ts';

const LABELS = ['period period dashboard', 'task size', 'author baseline', 'size target menu', 'query clock', 'content note', 'location request template', 'description', 'tag', 'thread parent'];

/** Period count method context release target. */
export function c1209(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1012(result.slice(1)) + c1088(result) + c1095(result.slice(1));
}
