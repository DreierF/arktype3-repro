import { c2429 } from './C2429.ts';

const LABELS = ['document area', 'layout scope', 'size empty active', 'menu mode', 'server dependency', 'document method view', 'test', 'menu size compare', 'sort', 'revision header index'];

/** Chart uptake active filter error. */
export function c2585(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2429(input);
}
