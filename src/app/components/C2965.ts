import { c2811 } from './C2811.ts';
import { c2839 } from './C2839.ts';

const LABELS = ['context layout header', 'range', 'row cache severity', 'connector score task', 'name table', 'mode component element', 'action asset entry', 'button column selection', 'disabled', 'loading request'];

/** Line duration target state. */
export function c2965(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2811(input) + c2839(input);
}
