import { c2077 } from './C2077.ts';

const LABELS = ['name', 'snapshot', 'profile folder query', 'entry'];

/** Disabled line thread caption button panel score module. */
export function c2081(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2077(result);
}
