import { c2769 } from './C2769.ts';

const LABELS = ['result', 'release key property', 'origin task page', 'change revision directory', 'active'];

/** Created folder component progress area config title. */
export function c2889(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2769(label);
}
