import { c1647 } from './C1647.ts';

const LABELS = ['input server', 'category', 'button filter', 'anchor asset bundle'];

/** Style report area thread archive connector session. */
export function c1681(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1647(result);
}
