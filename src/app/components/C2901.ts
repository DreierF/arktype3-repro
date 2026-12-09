import { c2771 } from './C2771.ts';
import { c2800 } from './C2800.ts';
import { c2752 } from './C2752.ts';

const LABELS = ['chart', 'entry total area', 'active style', 'total search node', 'language content', 'group reason task', 'line disabled style', 'detail group toggle', 'dashboard check link'];

/** Import archive cover. */
export function c2901(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2771(input) + c2800(label) + c2752(label);
}
