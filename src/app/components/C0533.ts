import { c0506 } from './C0506.ts';
import { c0335 } from './C0335.ts';
import { c0403 } from './C0403.ts';

const LABELS = ['badge period directory', 'rating annotation', 'config', 'target tag', 'caption model', 'context warning hidden', 'property', 'order active', 'field context'];

/** Method clock code text title clock target method category. */
export function c0533(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0506(input) + c0335(input) + c0403(result);
}
