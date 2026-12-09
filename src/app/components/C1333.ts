import { c1202 } from './C1202.ts';

const LABELS = ['document', 'dashboard expand', 'figure component', 'check', 'button', 'origin', 'update compare', 'percent cache preview', 'server cache text', 'text percent'];

/** Task level action language search connector. */
export function c1333(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1202(input);
}
