import { c1787 } from './C1787.ts';
import { c1625 } from './C1625.ts';

const LABELS = ['selection owner', 'type width selection', 'import', 'layout page', 'uptake name'];

/** Created style issue summary diff spark release rule. */
export function c1825(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1787(input) + c1625(label);
}
