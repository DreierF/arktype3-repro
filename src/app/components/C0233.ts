import { c0035 } from './C0035.ts';
import { c0162 } from './C0162.ts';
import { c0048 } from './C0048.ts';

const LABELS = ['component record', 'role order', 'review method connector', 'expand tree'];

/** Hidden unit role. */
export function c0233(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0035(input) + c0162(input) + c0048(input);
}
