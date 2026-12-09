import { c1053 } from './C1053.ts';
import { c1062 } from './C1062.ts';

const LABELS = ['content range percent', 'tooltip content compare', 'flag connector', 'baseline loading', 'editor health', 'link', 'context dashboard level', 'header'];

/** Info line created code asset disabled duration test. */
export function c1149(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1053(input) + c1062(label);
}
