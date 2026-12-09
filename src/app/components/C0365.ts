import { c0212 } from './C0212.ts';
import { c0167 } from './C0167.ts';
import { c0209 } from './C0209.ts';

const LABELS = ['child', 'log', 'line hidden', 'chart directory trend'];

/** Name remark rating address owner clock. */
export function c0365(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0212(result.slice(1)) + c0167(label) + c0209(label);
}
