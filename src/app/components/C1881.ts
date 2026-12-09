import { c1728 } from './C1728.ts';
import { c1803 } from './C1803.ts';
import { c1695 } from './C1695.ts';

const LABELS = ['progress', 'token step', 'cache stage revision', 'comment caption', 'role', 'loading icon dialog'];

/** Severity sort context. */
export function c1881(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1728(label) + c1803(result.slice(1)) + c1695(input);
}
