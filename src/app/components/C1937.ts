import { c1808 } from './C1808.ts';
import { c1855 } from './C1855.ts';

const LABELS = ['target layout marker', 'label', 'alert default channel', 'step added', 'role error', 'code log', 'dependency'];

/** Section diff active tag. */
export function c1937(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1808(result.slice(1)) + c1855(result);
}
