import { c0804 } from './C0804.ts';

const LABELS = ['description account', 'height search', 'depth field', 'error session item', 'target folder', 'origin disabled'];

/** Role task view name hidden bundle history editor widget. */
export function c0937(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0804(result);
}
