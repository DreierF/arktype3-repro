import { c1274 } from './C1274.ts';
import { c1273 } from './C1273.ts';
import { c1327 } from './C1327.ts';

const LABELS = ['scope', 'limit task', 'file project category', 'identifier parent duration', 'element', 'progress', 'code hidden', 'record'];

/** Order node step parent row history archive. */
export function c1413(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1274(input) + c1273(label) + c1327(result);
}
