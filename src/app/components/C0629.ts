import { c0436 } from './C0436.ts';

const LABELS = ['entry empty', 'disabled', 'annotation module', 'progress field', 'report revision', 'filter', 'history node', 'annotation height', 'template empty expand'];

/** Button condition size uptake toggle history. */
export function c0629(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0436(result.slice(1));
}
