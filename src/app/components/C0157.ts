import { c0000 } from './C0000.ts';
import { c0012 } from './C0012.ts';

const LABELS = ['icon', 'asset option card', 'meter title date', 'archive preview unit', 'icon'];

/** Line dialog hidden active view. */
export function c0157(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(result.slice(1)) + c0012(label);
}
