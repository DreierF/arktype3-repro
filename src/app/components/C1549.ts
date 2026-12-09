import { c1426 } from './C1426.ts';
import { c1541 } from './C1541.ts';
import { c1495 } from './C1495.ts';

const LABELS = ['child', 'build widget', 'step input', 'account widget badge'];

/** Hidden format meter depth baseline severity remark spark panel. */
export function c1549(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1426(result) + c1541(input) + c1495(input);
}
