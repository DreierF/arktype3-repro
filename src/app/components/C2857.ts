import { c2688 } from './C2688.ts';
import { c2856 } from './C2856.ts';

const LABELS = ['action comment', 'name card filter', 'template', 'column child header', 'collapse project', 'limit archive', 'config', 'size menu', 'action server', 'archive rule uptake', 'index release connector'];

/** Review owner archive revision channel cache item. */
export function c2857(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2688(result) + c2856(result);
}
