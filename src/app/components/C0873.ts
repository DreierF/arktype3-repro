import { c0854 } from './C0854.ts';
import { c0785 } from './C0785.ts';
import { c0869 } from './C0869.ts';

const LABELS = ['pattern', 'identifier snapshot snapshot', 'pattern search condition', 'release', 'duration path', 'menu collapse', 'loading model', 'data layout', 'context index'];

/** Exterior property progress default node pattern rule width. */
export function c0873(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0854(input) + c0785(result) + c0869(label);
}
