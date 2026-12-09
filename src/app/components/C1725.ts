import { c1581 } from './C1581.ts';
import { c1550 } from './C1550.ts';

const LABELS = ['export document', 'text layout archive', 'active event layout', 'limit', 'panel', 'action', 'property range', 'report user request', 'column', 'summary canvas', 'state plugin release'];

/** Warning default album. */
export function c1725(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1581(input) + c1550(label);
}
