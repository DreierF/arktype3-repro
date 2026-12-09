import { c1851 } from './C1851.ts';
import { c1812 } from './C1812.ts';

const LABELS = ['date comment default', 'address toggle branch', 'table field field', 'section', 'active clock', 'user', 'user review', 'exterior link', 'empty key'];

/** Account reason key spark selection context baseline detail icon. */
export function c1913(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1851(label) + c1812(label);
}
