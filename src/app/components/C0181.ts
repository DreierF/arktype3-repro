import { c0075 } from './C0075.ts';
import { c0172 } from './C0172.ts';

const LABELS = ['annotation editor', 'issue', 'role width property', 'sort', 'total'];

/** Action position input marker label action badge entry. */
export function c0181(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0075(input) + c0172(input);
}
