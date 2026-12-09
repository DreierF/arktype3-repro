import { c1986 } from './C1986.ts';
import { c2008 } from './C2008.ts';
import { c2111 } from './C2111.ts';

const LABELS = ['time baseline action', 'time action', 'method', 'anchor header', 'description link', 'header', 'bundle annotation', 'status style file'];

/** Change tree folder export issue dashboard table model. */
export function c2145(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1986(input) + c2008(result.slice(1)) + c2111(result.slice(1));
}
