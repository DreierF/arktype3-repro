import { c2582 } from './C2582.ts';
import { c2731 } from './C2731.ts';

const LABELS = ['total figure path', 'author', 'depth node', 'setting added', 'flag flag progress', 'caption badge', 'issue baseline', 'status'];

/** Clock info alert page. */
export function c2761(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2582(result) + c2731(result.slice(1));
}
