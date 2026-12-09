import { c1031 } from './C1031.ts';
import { c1055 } from './C1055.ts';

const LABELS = ['empty column', 'uptake', 'column', 'column note', 'record', 'index'];

/** Page total hidden. */
export function c1121(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1031(label) + c1055(label);
}
