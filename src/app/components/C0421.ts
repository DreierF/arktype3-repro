import { c0377 } from './C0377.ts';
import { c0276 } from './C0276.ts';

const LABELS = ['category', 'severity', 'tag menu server', 'owner expand', 'child entry', 'panel unit'];

/** Task action remark period archive server category percent release. */
export function c0421(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0377(result.slice(1)) + c0276(result.slice(1));
}
