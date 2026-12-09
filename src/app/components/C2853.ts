import { c2832 } from './C2832.ts';
import { c2694 } from './C2694.ts';
import { c2710 } from './C2710.ts';

const LABELS = ['data mode', 'style', 'added', 'code sort', 'language', 'bundle entry pattern', 'reason exterior input', 'marker'];

/** Release score level size badge menu period log. */
export function c2853(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2832(result.slice(1)) + c2694(result) + c2710(result.slice(1));
}
