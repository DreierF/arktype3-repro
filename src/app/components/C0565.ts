import { c0499 } from './C0499.ts';
import { c0561 } from './C0561.ts';

const LABELS = ['percent', 'data source badge', 'expand index document', 'style component index', 'cover', 'header code total', 'button editor', 'token report message', 'exterior', 'stage property dashboard', 'detail'];

/** Revision connector element config. */
export function c0565(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0499(result.slice(1)) + c0561(result);
}
