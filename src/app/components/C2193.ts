import { c2183 } from './C2183.ts';
import { c2073 } from './C2073.ts';
import { c2026 } from './C2026.ts';

const LABELS = ['table item', 'view', 'role query collapse', 'log template', 'update data dashboard', 'index template', 'area header'];

/** Method release label. */
export function c2193(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2183(result) + c2073(input) + c2026(result);
}
