import { c0409 } from './C0409.ts';
import { c0335 } from './C0335.ts';
import { c0431 } from './C0431.ts';

const LABELS = ['diff panel clock', 'document target', 'method', 'stage folder', 'icon', 'meter', 'title review', 'asset dependency', 'view unit', 'parent'];

/** Card session panel. */
export function c0521(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0409(result.slice(1)) + c0335(result.slice(1)) + c0431(input);
}
