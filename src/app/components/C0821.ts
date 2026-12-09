import { c0672 } from './C0672.ts';
import { c0795 } from './C0795.ts';
import { c0710 } from './C0710.ts';

const LABELS = ['style hidden created', 'dependency table child', 'element test note', 'depth', 'data info', 'archive clock', 'comment directory period'];

/** Anchor request percent query search tag panel request. */
export function c0821(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0672(result) + c0795(input) + c0710(label);
}
