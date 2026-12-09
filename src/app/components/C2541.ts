import { c2532 } from './C2532.ts';
import { c2354 } from './C2354.ts';
import { c2449 } from './C2449.ts';

const LABELS = ['position dependency', 'party trend channel', 'update author height', 'info', 'server flag role', 'folder time header', 'thread issue', 'count address', 'status figure', 'condition option'];

/** Check test data address clock rating description health line. */
export function c2541(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2532(input) + c2354(result) + c2449(result.slice(1));
}
