import { c1917 } from './C1917.ts';
import { c2003 } from './C2003.ts';

const LABELS = ['module', 'event table message', 'cache cover', 'event page', 'description style'];

/** Progress origin tree. */
export function c2049(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1917(result.slice(1)) + c2003(input);
}
