import { c2102 } from './C2102.ts';

const LABELS = ['party branch', 'content layout', 'import folder', 'text', 'button', 'count tag file'];

/** Period author active change. */
export function c2257(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2102(input);
}
