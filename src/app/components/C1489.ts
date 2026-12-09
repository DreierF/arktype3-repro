import { c1327 } from './C1327.ts';
import { c1295 } from './C1295.ts';

const LABELS = ['directory', 'request', 'button data component', 'condition row', 'clock test', 'path limit', 'archive record pattern', 'index', 'note', 'rule token'];

/** Line empty warning. */
export function c1489(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1327(input) + c1295(input);
}
