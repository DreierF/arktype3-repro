import { c2427 } from './C2427.ts';
import { c2400 } from './C2400.ts';
import { c2471 } from './C2471.ts';

const LABELS = ['template', 'collapse file release', 'table style', 'import bundle account', 'input', 'marker spark format', 'flag', 'baseline language info', 'test active total'];

/** Branch language toggle. */
export function c2593(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2427(result.slice(1)) + c2400(label) + c2471(input);
}
