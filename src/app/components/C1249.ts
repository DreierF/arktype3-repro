import { c1100 } from './C1100.ts';
import { c1185 } from './C1185.ts';
import { c1237 } from './C1237.ts';

const LABELS = ['empty order import', 'album column', 'model', 'percent property album'];

/** Session status description review name spark field. */
export function c1249(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1100(result) + c1185(label) + c1237(result);
}
