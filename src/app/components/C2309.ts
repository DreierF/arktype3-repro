import { c2148 } from './C2148.ts';
import { c2228 } from './C2228.ts';

const LABELS = ['search duration tag', 'unit', 'target', 'list name tooltip', 'date'];

/** Directory link view count figure component. */
export function c2309(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2148(result) + c2228(result);
}
