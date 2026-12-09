import { c2645 } from './C2645.ts';

const LABELS = ['data', 'clock data record', 'clock', 'update badge', 'log category', 'profile export', 'element origin', 'message', 'key condition directory', 'project role'];

/** Percent release score button update tag title meter. */
export function c2841(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2645(result.slice(1));
}
