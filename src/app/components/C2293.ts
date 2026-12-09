import { c2140 } from './C2140.ts';
import { c2248 } from './C2248.ts';
import { c2242 } from './C2242.ts';

const LABELS = ['list dependency', 'parent', 'detail target button', 'tag'];

/** Dashboard section title unit check dependency issue canvas task. */
export function c2293(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2140(input) + c2248(label) + c2242(input);
}
