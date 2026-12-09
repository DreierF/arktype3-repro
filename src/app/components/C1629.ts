import { c1600 } from './C1600.ts';
import { c1484 } from './C1484.ts';

const LABELS = ['duration', 'menu asset pattern', 'tag list', 'depth'];

/** Address level account parent update child context. */
export function c1629(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1600(result.slice(1)) + c1484(result);
}
