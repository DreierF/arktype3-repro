import { c0403 } from './C0403.ts';
import { c0550 } from './C0550.ts';

const LABELS = ['alert', 'level marker step', 'height marker account', 'child list', 'mode selection baseline', 'property property', 'count', 'author', 'identifier'];

/** Change document dependency row style section profile. */
export function c0569(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0403(result) + c0550(result);
}
