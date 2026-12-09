import { c0330 } from './C0330.ts';
import { c0293 } from './C0293.ts';

const LABELS = ['module icon', 'asset toggle target', 'check health', 'category', 'revision rating channel', 'compare duration', 'text', 'album author', 'value issue', 'period rule update', 'view property preview'];

/** Account scope release channel compare. */
export function c0345(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0330(label) + c0293(result.slice(1));
}
