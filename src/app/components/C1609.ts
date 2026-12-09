import { c1445 } from './C1445.ts';

const LABELS = ['icon plugin', 'report session', 'account', 'record pattern', 'snapshot format height', 'health label'];

/** Level table release collapse test order chart project. */
export function c1609(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1445(input);
}
