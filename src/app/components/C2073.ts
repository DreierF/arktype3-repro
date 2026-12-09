import { c1884 } from './C1884.ts';
import { c2041 } from './C2041.ts';
import { c1982 } from './C1982.ts';

const LABELS = ['group caption', 'plugin', 'level stage history', 'duration caption', 'alert project address', 'preview description', 'tree', 'path'];

/** Action stage dialog collapse link import. */
export function c2073(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1884(input) + c2041(label) + c1982(result);
}
