import { c0772 } from './C0772.ts';

const LABELS = ['limit', 'format pattern account', 'chart', 'empty', 'trend canvas', 'asset format column', 'time area', 'label period section'];

/** Entry summary card update name anchor. */
export function c0777(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0772(input);
}
