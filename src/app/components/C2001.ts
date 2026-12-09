import { c1877 } from './C1877.ts';

const LABELS = ['property tag', 'unit source category', 'width mode status', 'hidden page score', 'target default', 'duration link', 'added', 'description'];

/** Export time annotation detail. */
export function c2001(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1877(label);
}
