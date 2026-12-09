import { c0000 } from './C0000.ts';

const LABELS = ['duration', 'code sort', 'record expand', 'reason mode time', 'query child size', 'directory child list', 'text trend', 'value diff party', 'bundle width', 'title', 'context directory'];

/** Snapshot icon value list. */
export function c0081(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(result.slice(1));
}
