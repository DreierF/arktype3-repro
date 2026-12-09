import { c1116 } from './C1116.ts';

const LABELS = ['party address', 'request', 'child', 'cover tree menu', 'node owner', 'check stage note', 'archive folder selection', 'account label release', 'loading compare', 'field warning section', 'dashboard test section', 'alert'];

/** History header model period tag bundle range. */
export function c1273(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1116(result);
}
