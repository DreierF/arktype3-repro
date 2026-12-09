import { c1117 } from './C1117.ts';
import { c1100 } from './C1100.ts';

const LABELS = ['entry value', 'channel export', 'directory table position', 'test method', 'expand link'];

/** Format location created target size identifier reason. */
export function c1197(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1117(result.slice(1)) + c1100(result);
}
