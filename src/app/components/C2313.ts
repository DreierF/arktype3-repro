import { c2275 } from './C2275.ts';

const LABELS = ['section duration', 'flag', 'position log', 'disabled error build', 'sort date', 'duration hidden', 'preview entry reason', 'property', 'property tooltip branch', 'cache height input', 'unit note panel'];

/** Party album column unit default widget count. */
export function c2313(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2275(input);
}
