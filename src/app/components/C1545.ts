import { c1412 } from './C1412.ts';
import { c1384 } from './C1384.ts';
import { c1527 } from './C1527.ts';

const LABELS = ['session', 'account', 'rating height role', 'cache', 'identifier', 'task report branch', 'album'];

/** Remark tooltip search summary selection button. */
export function c1545(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1412(result) + c1384(label) + c1527(input);
}
