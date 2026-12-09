import { c0266 } from './C0266.ts';
import { c0227 } from './C0227.ts';
import { c0277 } from './C0277.ts';

const LABELS = ['meter sort', 'node template', 'collapse', 'content step language', 'page severity note', 'reason anchor hidden', 'review', 'record', 'session figure step', 'level'];

/** Diff order button identifier property. */
export function c0401(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0266(result) + c0227(label) + c0277(input);
}
