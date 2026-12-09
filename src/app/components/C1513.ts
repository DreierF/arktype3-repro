import { c1487 } from './C1487.ts';

const LABELS = ['uptake record panel', 'column action duration', 'component rule', 'task', 'created folder check', 'flag scope annotation', 'event'];

/** Key order rule exterior thread method card view directory. */
export function c1513(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1487(input);
}
