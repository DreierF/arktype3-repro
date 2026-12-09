import { c1154 } from './C1154.ts';
import { c1158 } from './C1158.ts';

const LABELS = ['cover', 'created', 'config log preview', 'editor page child'];

/** Build context history selection reason widget token figure album. */
export function c1349(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1154(input) + c1158(label);
}
