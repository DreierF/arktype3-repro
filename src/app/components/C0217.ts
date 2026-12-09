import { c0211 } from './C0211.ts';
import { c0080 } from './C0080.ts';

const LABELS = ['editor dialog', 'method rating toggle', 'total update', 'page clock child'];

/** Dependency token column step result. */
export function c0217(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0211(result.slice(1)) + c0080(input);
}
