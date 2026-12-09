import { c0280 } from './C0280.ts';

const LABELS = ['bundle dashboard profile', 'canvas tooltip', 'child loading', 'type query sort', 'alert', 'type range data', 'context config', 'dependency'];

/** Key format history data. */
export function c0405(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0280(label);
}
