import { c1141 } from './C1141.ts';

const LABELS = ['anchor', 'annotation column', 'item scope', 'bundle', 'request model created', 'spark trend index', 'parent'];

/** Mode field header folder. */
export function c1221(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1141(result.slice(1));
}
