import { c0667 } from './C0667.ts';
import { c0584 } from './C0584.ts';

const LABELS = ['menu info', 'summary', 'default tooltip', 'duration', 'issue archive tag', 'widget'];

/** Diff thread log. */
export function c0753(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0667(result.slice(1)) + c0584(result);
}
