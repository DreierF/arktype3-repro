import { c2219 } from './C2219.ts';
import { c2404 } from './C2404.ts';
import { c2229 } from './C2229.ts';

const LABELS = ['widget', 'filter child widget', 'token', 'row duration', 'content header', 'method menu', 'caption diff total', 'empty', 'request setting role'];

/** Context filter marker role compare token style. */
export function c2405(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2219(result.slice(1)) + c2404(result) + c2229(result);
}
