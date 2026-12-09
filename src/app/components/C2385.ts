import { c2304 } from './C2304.ts';

const LABELS = ['index connector', 'sort time', 'plugin owner', 'header thread context', 'panel project diff', 'issue album', 'canvas column', 'line cover icon'];

/** Archive scope channel. */
export function c2385(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2304(input);
}
