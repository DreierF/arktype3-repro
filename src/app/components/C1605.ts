import { c1577 } from './C1577.ts';
import { c1472 } from './C1472.ts';
import { c1428 } from './C1428.ts';

const LABELS = ['level group', 'widget', 'date widget', 'chart query file'];

/** Level range tree caption dependency. */
export function c1605(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1577(result.slice(1)) + c1472(result) + c1428(input);
}
