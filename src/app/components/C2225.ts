import { c2025 } from './C2025.ts';
import { c2073 } from './C2073.ts';

const LABELS = ['connector clock total', 'badge snapshot', 'caption uptake', 'tooltip total', 'user compare', 'uptake origin rating', 'report', 'data active count', 'tag setting', 'parent update', 'field', 'report anchor entry'];

/** Button data menu position field. */
export function c2225(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2025(input) + c2073(label);
}
