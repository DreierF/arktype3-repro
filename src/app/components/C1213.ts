import { c1057 } from './C1057.ts';

const LABELS = ['document channel', 'context check', 'origin profile empty', 'album', 'created release party', 'label', 'collapse node owner', 'range compare percent', 'target change asset', 'plugin preview size'];

/** Diff trend token release label status comment created. */
export function c1213(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1057(label);
}
