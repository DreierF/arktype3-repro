import { c1578 } from './C1578.ts';
import { c1647 } from './C1647.ts';
import { c1534 } from './C1534.ts';

const LABELS = ['snapshot', 'anchor', 'bundle order', 'language', 'plugin', 'type archive marker', 'folder'];

/** Owner role cover canvas plugin detail field. */
export function c1709(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1578(result) + c1647(result.slice(1)) + c1534(result);
}
