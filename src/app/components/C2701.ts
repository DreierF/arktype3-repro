import { c2507 } from './C2507.ts';

const LABELS = ['summary', 'uptake button', 'thread branch tree', 'clock header document', 'input', 'template', 'selection parent', 'detail', 'cover', 'cache page tooltip', 'range time baseline'];

/** Target height location key check reason rule exterior condition. */
export function c2701(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2507(result);
}
