import { c0925 } from './C0925.ts';

const LABELS = ['component', 'version expand option', 'result dependency tooltip', 'location icon', 'request', 'input progress detail'];

/** Connector menu loading target. */
export function c1041(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0925(label);
}
