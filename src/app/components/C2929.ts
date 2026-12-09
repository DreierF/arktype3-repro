import { c2836 } from './C2836.ts';
import { c2744 } from './C2744.ts';
import { c2823 } from './C2823.ts';

const LABELS = ['button list', 'card', 'trend scope', 'sort', 'element', 'thread task', 'error server spark', 'setting', 'result', 'note', 'address percent field', 'button plugin'];

/** Setting marker change. */
export function c2929(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2836(label) + c2744(input) + c2823(result);
}
