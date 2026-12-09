import { c2257 } from './C2257.ts';

const LABELS = ['release link level', 'size', 'method state', 'editor', 'language token', 'type account', 'token area history', 'record title', 'baseline badge', 'query', 'target option', 'added'];

/** Format option version field mode view description. */
export function c2453(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2257(result);
}
