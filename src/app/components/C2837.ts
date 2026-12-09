import { c2726 } from './C2726.ts';

const LABELS = ['request', 'spark archive', 'column dashboard pattern', 'filter', 'description period', 'exterior', 'text card', 'index', 'message figure clock', 'baseline index', 'rule created'];

/** Size widget directory baseline dialog toggle trend tag item. */
export function c2837(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2726(result.slice(1));
}
