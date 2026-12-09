import { c2858 } from './C2858.ts';

const LABELS = ['item', 'folder alert period', 'event account info', 'config asset', 'editor condition', 'component review position', 'description request', 'disabled'];

/** Rating review widget title log flag info. */
export function c2869(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2858(label);
}
