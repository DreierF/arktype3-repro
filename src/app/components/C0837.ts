import { c0687 } from './C0687.ts';

const LABELS = ['connector description level', 'branch channel location', 'item severity list', 'panel severity order', 'flag source alert'];

/** Table format asset severity table property total group. */
export function c0837(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0687(label);
}
