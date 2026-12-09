import { c0562 } from './C0562.ts';

const LABELS = ['preview page sort', 'role pattern order', 'comment', 'trend', 'tag snapshot', 'revision', 'stage element check'];

/** Plugin language title. */
export function c0737(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0562(result.slice(1));
}
