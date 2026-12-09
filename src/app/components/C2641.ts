import { c2554 } from './C2554.ts';

const LABELS = ['column rating', 'setting setting', 'preview language widget', 'clock page data', 'name bundle filter', 'review context', 'option stage author'];

/** Summary item setting test. */
export function c2641(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2554(input);
}
