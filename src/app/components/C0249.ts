import { c0138 } from './C0138.ts';
import { c0071 } from './C0071.ts';

const LABELS = ['trend plugin', 'item description issue', 'rule session account', 'module', 'status', 'period entry warning', 'width warning log', 'status archive property', 'document'];

/** Position user link. */
export function c0249(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0138(input) + c0071(result);
}
