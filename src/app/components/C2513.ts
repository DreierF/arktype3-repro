import { c2366 } from './C2366.ts';

const LABELS = ['pattern import', 'panel report', 'issue', 'plugin', 'history clock context', 'archive', 'role cache scope'];

/** Card info canvas line archive setting. */
export function c2513(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2366(label);
}
