import { c0426 } from './C0426.ts';

const LABELS = ['area server summary', 'caption', 'key', 'tooltip expand'];

/** Identifier target loading percent remark identifier snapshot section. */
export function c0625(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0426(result.slice(1));
}
