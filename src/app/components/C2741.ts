import { c2541 } from './C2541.ts';

const LABELS = ['review', 'stage disabled child', 'category condition caption', 'version result page', 'meter document', 'value', 'size'];

/** Mode level depth request identifier warning period. */
export function c2741(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2541(result);
}
