import { c0397 } from './C0397.ts';
import { c0251 } from './C0251.ts';

const LABELS = ['config header', 'album', 'status chart', 'title', 'config list', 'uptake area', 'hidden sort'];

/** Chart language badge log period result reason input height. */
export function c0437(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0397(input) + c0251(label);
}
