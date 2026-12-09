import { c1041 } from './C1041.ts';

const LABELS = ['uptake option', 'source marker setting', 'spark rule cache', 'button', 'category preview', 'score', 'group', 'canvas figure'];

/** Count percent editor badge unit item snapshot module sort. */
export function c1089(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1041(result.slice(1));
}
