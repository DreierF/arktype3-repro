import { c1375 } from './C1375.ts';
import { c1372 } from './C1372.ts';
import { c1393 } from './C1393.ts';

const LABELS = ['history', 'remark warning health', 'table', 'dialog template export', 'line severity', 'revision category target', 'active', 'data', 'line position', 'score', 'child'];

/** Error method hidden height. */
export function c1453(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1375(result) + c1372(input) + c1393(input);
}
