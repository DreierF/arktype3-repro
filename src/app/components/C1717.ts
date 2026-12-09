import { c1651 } from './C1651.ts';

const LABELS = ['panel flag address', 'preview text', 'archive layout', 'log bundle area', 'info', 'directory period mode'];

/** Bundle description scope info value version created. */
export function c1717(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1651(label);
}
