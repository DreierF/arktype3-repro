import { c2168 } from './C2168.ts';

const LABELS = ['directory', 'type', 'severity cache branch', 'field meter', 'header percent', 'task', 'canvas date area', 'location action'];

/** Entry key revision. */
export function c2361(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2168(label);
}
