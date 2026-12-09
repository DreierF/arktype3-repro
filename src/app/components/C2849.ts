import { c2761 } from './C2761.ts';

const LABELS = ['severity comment meter', 'tag project', 'field dialog account', 'mode stage issue'];

/** Period preview method time record. */
export function c2849(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2761(input);
}
