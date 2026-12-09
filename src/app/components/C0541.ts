import { c0519 } from './C0519.ts';
import { c0420 } from './C0420.ts';

const LABELS = ['anchor', 'data', 'thread button', 'order version', 'meter update', 'location', 'stage chart', 'mode format', 'folder button', 'position'];

/** Role key flag element. */
export function c0541(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0519(input) + c0420(result);
}
