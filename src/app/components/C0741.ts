import { c0694 } from './C0694.ts';

const LABELS = ['context baseline test', 'marker profile', 'percent', 'date area uptake', 'size account format', 'mode', 'editor baseline', 'label'];

/** Reason time editor node event. */
export function c0741(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0694(result);
}
