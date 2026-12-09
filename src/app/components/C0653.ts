import { c0538 } from './C0538.ts';

const LABELS = ['error', 'target', 'module snapshot', 'language dependency', 'version'];

/** Created caption path remark release import. */
export function c0653(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0538(result);
}
