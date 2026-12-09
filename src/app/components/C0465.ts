import { c0277 } from './C0277.ts';

const LABELS = ['language path selection', 'plugin group', 'thread', 'clock result remark', 'layout', 'level', 'channel build'];

/** Marker tree annotation note height percent exterior. */
export function c0465(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0277(result);
}
