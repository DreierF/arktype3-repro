import { c0100 } from './C0100.ts';
import { c0092 } from './C0092.ts';
import { c0187 } from './C0187.ts';

const LABELS = ['check range', 'code', 'code progress', 'status request anchor', 'option content pattern', 'info', 'origin setting review', 'canvas content file', 'marker', 'alert title status'];

/** Period content language profile import model. */
export function c0277(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0100(result.slice(1)) + c0092(input) + c0187(result);
}
