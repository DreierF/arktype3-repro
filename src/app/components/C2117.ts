import { c1930 } from './C1930.ts';

const LABELS = ['name size', 'detail editor name', 'annotation', 'duration path'];

/** Area trend tooltip state editor asset. */
export function c2117(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1930(input);
}
