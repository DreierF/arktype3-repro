import { c1343 } from './C1343.ts';

const LABELS = ['button branch template', 'created', 'token', 'flag owner setting', 'category', 'list widget clock', 'directory', 'issue export', 'record issue comment', 'identifier dialog'];

/** Snapshot layout child tree build. */
export function c1477(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1343(result.slice(1));
}
