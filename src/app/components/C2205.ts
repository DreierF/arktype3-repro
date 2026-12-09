import { c2024 } from './C2024.ts';
import { c2058 } from './C2058.ts';
import { c2120 } from './C2120.ts';

const LABELS = ['account scope page', 'panel created', 'language data anchor', 'thread selection state', 'log', 'plugin'];

/** Compare task node. */
export function c2205(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2024(result) + c2058(result) + c2120(input);
}
